import { existsSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { DatabaseSync } from 'node:sqlite'

const LEVELS = ['soul', 'user', 'rules', 'project', 'fact', 'lesson', 'topic']
const HAS_PROJECT = new Set(['project', 'fact', 'lesson', 'topic'])
const HAS_SUBCAT = new Set(['project'])
const HAS_GOAL = new Set(['topic'])
const HAS_CORRECTED = new Set(['lesson'])
const CORE_MIN_IMPORTANCE = 4

const TAG = '[memory-map]'

function writeJson(res, status, body) {
  const text = JSON.stringify(body)
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  res.end(text)
}

function findDb(cwd) {
  if (typeof cwd !== 'string' || cwd.length === 0) return null
  const p = join(cwd, '.dsh-meow', 'memory.db')
  try {
    return existsSync(p) && statSync(p).isFile() ? p : null
  } catch {
    return null
  }
}

function safeParseKeywords(raw) {
  if (typeof raw !== 'string' || raw.length === 0) return []
  try {
    const v = JSON.parse(raw)
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []
  } catch {
    return []
  }
}

function tableExists(db, name) {
  try {
    const hit = db.prepare("select name from sqlite_master where type='table' and name=?").get(name)
    return hit !== undefined
  } catch {
    return false
  }
}

function readLayerStats(db, level) {
  if (!tableExists(db, level)) return null
  let rows = []
  try {
    rows = db.prepare(`select status, count(*) n, sum(length(content)) chars from "${level}" group by status`).all()
  } catch {
    return null
  }
  const by = {}
  for (const r of rows) by[String(r.status)] = { n: Number(r.n) || 0, chars: Number(r.chars) || 0 }
  const active = by.active || { n: 0, chars: 0 }
  const stale = by.stale || { n: 0, chars: 0 }
  const archived = by.archived || { n: 0, chars: 0 }
  return { name: level, active: active.n, chars: active.chars, stale: stale.n, archived: archived.n }
}

function readEntries(db, level) {
  if (!tableExists(db, level)) return []
  const cols = [
    'id', 'title', 'content', 'importance', 'status', 'keywords',
    'hit_count', 'created_at', 'updated_at',
  ]
  if (HAS_PROJECT.has(level)) cols.push('project')
  if (HAS_SUBCAT.has(level)) cols.push('subcategory')
  if (HAS_GOAL.has(level)) cols.push('goal')
  if (HAS_CORRECTED.has(level)) cols.push('corrected')
  let rows = []
  try {
    rows = db.prepare(`select ${cols.join(',')} from "${level}" where status in ('active','stale')`).all()
  } catch {
    return []
  }
  return rows.map((r) => ({
    id: String(r.id),
    level,
    title: typeof r.title === 'string' ? r.title : '',
    content: typeof r.content === 'string' ? r.content : '',
    importance: Number(r.importance) || 1,
    status: String(r.status),
    project: typeof r.project === 'string' ? r.project : '',
    subcategory: typeof r.subcategory === 'string' ? r.subcategory : '',
    goal: typeof r.goal === 'string' ? r.goal : '',
    corrected: r.corrected === 1 || r.corrected === true,
    keywords: safeParseKeywords(r.keywords),
    hitCount: Number(r.hit_count) || 0,
    createdAt: Number(r.created_at) || 0,
    updatedAt: Number(r.updated_at) || 0,
    chars: (typeof r.content === 'string' ? r.content.length : 0),
  }))
}

function readProjectTotals(entries) {
  const map = new Map()
  for (const e of entries) {
    if (e.status !== 'active') continue
    const key = e.project.trim() || '(未标记)'
    map.set(key, (map.get(key) || 0) + 1)
  }
  const list = [...map.entries()].map(([name, count]) => ({ name, count }))
  list.sort((a, b) => b.count - a.count)
  return list
}

function readMemory(dbPath) {
  const db = new DatabaseSync(dbPath, { readOnly: true })
  try {
    const layers = []
    const entries = []
    for (const level of LEVELS) {
      const stat = readLayerStats(db, level)
      if (stat !== null) layers.push(stat)
      entries.push(...readEntries(db, level))
    }
    const activeEntries = entries.filter((e) => e.status === 'active')
    const totalChars = activeEntries.reduce((s, e) => s + e.chars, 0)
    const pinned = activeEntries.filter((e) => {
      if (e.level === 'soul' || e.level === 'user' || e.level === 'rules') return true
      return e.importance >= CORE_MIN_IMPORTANCE
    })
    const pinnedChars = pinned.reduce((s, e) => s + e.chars, 0)
    let dreams = []
    if (tableExists(db, 'dream_log')) {
      try {
        dreams = db.prepare('select run_at, summary from dream_log order by run_at desc limit 6').all()
          .map((r) => ({ runAt: Number(r.run_at) || 0, summary: typeof r.summary === 'string' ? r.summary : '' }))
      } catch {
        dreams = []
      }
    }
    return {
      layers,
      entries,
      projects: readProjectTotals(entries),
      dreams,
      totals: {
        active: activeEntries.length,
        chars: totalChars,
        pinned: pinned.length,
        pinnedChars,
        ratio: totalChars > 0 ? pinnedChars / totalChars : 0,
      },
    }
  } finally {
    try {
      db.close()
    } catch {
      /* ignore */
    }
  }
}

function workspaceCache() {
  return { at: 0, list: null }
}
const wsCache = workspaceCache()

async function collectWorkspaces(ctx) {
  if (wsCache.list !== null && Date.now() - wsCache.at < 5000) return wsCache.list
  const seen = new Set()
  try {
    const sp = ctx.get?.('sessionPersistence')
    const sessions = typeof sp?.list === 'function' ? await sp.list() : []
    for (const s of sessions) {
      const cwd = s?.cwd ?? s?.header?.cwd
      if (typeof cwd === 'string' && cwd.length > 0) seen.add(cwd)
    }
  } catch {
    /* ignore */
  }
  try {
    const reg = ctx.get?.('workspaceRegistry')
    const list = typeof reg?.list === 'function' ? reg.list() : []
    for (const w of list) {
      const p = w?.path ?? w?.directory
      if (typeof p === 'string' && p.length > 0) seen.add(p)
    }
  } catch {
    /* ignore */
  }
  try {
    seen.add(process.cwd())
  } catch {
    /* ignore */
  }
  const out = []
  for (const cwd of seen) {
    let db = null
    try {
      db = findDb(cwd)
    } catch {
      db = null
    }
    if (db !== null) {
      let title = cwd
      let mtime = 0
      try {
        title = resolve(cwd).split(/[\\/]/).filter(Boolean).pop() || cwd
      } catch {
        /* ignore */
      }
      try {
        mtime = statSync(db).mtimeMs
      } catch {
        mtime = 0
      }
      out.push({ path: cwd, db, title, mtime })
    }
  }
  out.sort((a, b) => b.mtime - a.mtime)
  wsCache.at = Date.now()
  wsCache.list = out
  return out
}

function mergeMemories(workspaces) {
  const seen = new Map()
  const perWorkspace = []
  for (const w of workspaces) {
    let mem = null
    try {
      mem = readMemory(w.db)
    } catch {
      continue
    }
    perWorkspace.push({ title: w.title, path: w.path, active: mem.totals.active, chars: mem.totals.chars })
    for (const e of mem.entries) {
      const prev = seen.get(e.id)
      if (prev === undefined || (e.updatedAt || 0) > (prev.updatedAt || 0)) {
        seen.set(e.id, { ...e, ws: w.title, wsPath: w.path })
      }
    }
  }
  const entries = [...seen.values()]
  const active = entries.filter((e) => e.status === 'active')
  const totalChars = active.reduce((s, e) => s + e.chars, 0)
  const pinned = active.filter((e) => e.level === 'soul' || e.level === 'user' || e.level === 'rules' || e.importance >= CORE_MIN_IMPORTANCE)
  const pinnedChars = pinned.reduce((s, e) => s + e.chars, 0)
  const layers = LEVELS.map((level) => {
    const inLayer = entries.filter((e) => e.level === level)
    const act = inLayer.filter((e) => e.status === 'active')
    return {
      name: level,
      active: act.length,
      chars: act.reduce((s, e) => s + e.chars, 0),
      stale: inLayer.filter((e) => e.status === 'stale').length,
      archived: 0,
    }
  }).filter((l) => l.active > 0 || l.stale > 0)
  return {
    scope: 'all',
    layers,
    entries,
    projects: readProjectTotals(entries),
    dreams: [],
    perWorkspace,
    totals: {
      active: active.length,
      chars: totalChars,
      pinned: pinned.length,
      pinnedChars,
      ratio: totalChars > 0 ? pinnedChars / totalChars : 0,
    },
  }
}

async function serveData(ctx, req, res) {
  const url = new URL(req.url || '/', 'http://127.0.0.1')
  const workspaces = await collectWorkspaces(ctx)
  if (url.searchParams.get('meta') === '1') {
    return writeJson(res, 200, {
      ok: true,
      workspaces: workspaces.map((w) => ({ path: w.path, title: w.title })),
    })
  }
  if (workspaces.length === 0) {
    return writeJson(res, 200, { ok: false, error: '没找到 .dsh-meow/memory.db', workspaces: [] })
  }
  const list = workspaces.map((w) => ({ path: w.path, title: w.title }))
  if (url.searchParams.get('scope') === 'all') {
    let merged
    try {
      merged = mergeMemories(workspaces)
    } catch (error) {
      return writeJson(res, 500, {
        ok: false,
        error: error instanceof Error ? error.message : String(error),
        workspaces: list,
      })
    }
    return writeJson(res, 200, {
      ok: true,
      workspace: '__all__',
      workspaceTitle: '全部工作区',
      workspaces: list,
      ...merged,
    })
  }
  const want = url.searchParams.get('ws')
  const target = workspaces.find((w) => w.path === want) ?? workspaces[0]
  let data
  try {
    data = readMemory(target.db)
  } catch (error) {
    return writeJson(res, 500, {
      ok: false,
      error: error instanceof Error ? error.message : String(error),
      workspaces: list,
    })
  }
  return writeJson(res, 200, {
    ok: true,
    workspace: target.path,
    workspaceTitle: target.title,
    workspaces: list,
    ...data,
  })
}

export const inject = ['webServer']

export function apply(ctx) {
  let webServer = null
  try {
    // 2026-11-04：声明了 inject=['webServer'] 之后硬依赖一定在；
    // 仍然保留 ctx.get 兜底，防止旧宿主上 inject 还没生效。
    webServer = ctx.webServer ?? ctx.get?.('webServer') ?? null
  } catch {
    webServer = null
  }
  if (webServer === null || webServer === undefined || typeof webServer.register !== 'function') {
    try {
      ctx.logger?.warn?.(`${TAG} webServer 未就绪，没有注册数据路由`)
    } catch {
      /* ignore */
    }
    return
  }
  const route = {
    kind: 'exact',
    path: '/memory-map/data',
    handler: (req, res) => {
      void serveData(ctx, req, res).catch((error) => {
        try {
          writeJson(res, 500, { ok: false, error: error instanceof Error ? error.message : String(error) })
        } catch {
          /* response already gone */
        }
      })
    },
  }
  try {
    ctx.effect(() => webServer.register(route))
  } catch (error) {
    try {
      ctx.logger?.warn?.(`${TAG} 路由注册失败: ${error instanceof Error ? error.message : String(error)}`)
    } catch {
      /* ignore */
    }
  }
}
