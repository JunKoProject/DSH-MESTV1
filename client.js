window.__ModuleLoader__.load({
  id: '@local/memory-map',
  factory(require) {
    const React = require('react')
    const { useState, useEffect, useRef, useMemo, useCallback } = React
    const h = React.createElement

    const LEVELS = [
      { key: 'soul', label: '身份', color: '#e3b23c' },
      { key: 'user', label: '关于你', color: '#e2909e' },
      { key: 'rules', label: '准则', color: '#6f9fd8' },
      { key: 'project', label: '项目', color: '#5fb3a1' },
      { key: 'fact', label: '碎事实', color: '#93a6bd' },
      { key: 'lesson', label: '教训', color: '#79c07a' },
      { key: 'topic', label: '话题', color: '#a98bd8' },
    ]
    const LEVEL_COLOR = {}
    const LEVEL_CN = {}
    for (const l of LEVELS) {
      LEVEL_COLOR[l.key] = l.color
      LEVEL_CN[l.key] = l.label
    }

    const CSS = `
.mm-root{display:flex;flex-direction:column;height:100%;min-height:520px;gap:0;color:var(--dsw-alias-label-primary);font-size:13px}
.mm-bar{display:flex;align-items:center;gap:10px;padding:10px 14px;border-bottom:1px solid var(--dsw-alias-border-l1);flex-wrap:wrap}
.mm-title{font-weight:600;font-size:13.5px;letter-spacing:.3px;margin-right:2px;white-space:nowrap}
.mm-sub{color:var(--dsw-alias-label-tertiary);font-size:11.5px;white-space:nowrap}
.mm-search{flex:1;min-width:140px;max-width:300px;height:28px;padding:0 10px;border-radius:7px;
  border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);
  color:var(--dsw-alias-label-primary);font-size:12px;outline:none}
.mm-search:focus{border-color:var(--dsw-alias-brand-primary)}
.mm-sel{height:28px;padding:0 8px;border-radius:7px;border:1px solid var(--dsw-alias-border-l1);
  background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font-size:12px;outline:none;max-width:220px}
.mm-btn{height:28px;padding:0 11px;border-radius:7px;border:1px solid var(--dsw-alias-border-l1);
  background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font-size:12px;cursor:pointer}
.mm-btn:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
.mm-chips{display:flex;gap:6px;flex-wrap:wrap}
.mm-chip{display:inline-flex;align-items:center;gap:5px;height:24px;padding:0 9px;border-radius:20px;
  border:1px solid var(--dsw-alias-border-l1);background:transparent;color:var(--dsw-alias-label-secondary);
  font-size:11.5px;cursor:pointer;user-select:none}
.mm-chip .dot{width:7px;height:7px;border-radius:50%}
.mm-chip.on{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
.mm-chip.off{opacity:.42}
.mm-body{flex:1;display:flex;min-height:0}
.mm-canvas-wrap{flex:1;position:relative;min-width:0;background:#0b0e13;overflow:hidden}
.mm-canvas{display:block;width:100%;height:100%;cursor:grab;position:relative;z-index:1}
.mm-canvas.dragging{cursor:grabbing}
.mm-hint{position:absolute;left:14px;bottom:12px;color:var(--dsw-alias-label-tertiary);font-size:11px;pointer-events:none}
.mm-stat{position:absolute;right:14px;bottom:12px;color:var(--dsw-alias-label-tertiary);font-size:11px;pointer-events:none;text-align:right;line-height:1.6}
.mm-tip{position:absolute;pointer-events:none;max-width:300px;padding:6px 9px;border-radius:7px;
  background:var(--dsw-alias-bg-overlay);border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-primary);
  font-size:11.5px;line-height:1.5;z-index:5;box-shadow:0 4px 16px rgba(0,0,0,.24)}
.mm-side{width:330px;border-left:1px solid var(--dsw-alias-border-l1);display:flex;flex-direction:column;
  background:var(--dsw-alias-bg-layer-1);min-height:0}
.mm-side-head{padding:11px 14px;border-bottom:1px solid var(--dsw-alias-border-l1);display:flex;align-items:center;gap:8px}
.mm-side-head .lv{font-size:11.5px;padding:2px 8px;border-radius:20px;border:1px solid var(--dsw-alias-border-l1)}
.mm-side-body{flex:1;overflow:auto;padding:13px 14px;line-height:1.7}
.mm-side-empty{padding:26px 16px;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:1.8;text-align:center}
.mm-content{white-space:pre-wrap;font-size:12.5px;line-height:1.75;color:var(--dsw-alias-label-primary);
  background:var(--dsw-alias-bg-layer-2);border-radius:8px;padding:10px 11px;margin-bottom:12px}
.mm-kv{display:flex;gap:10px;padding:3px 0;font-size:12px}
.mm-kv .k{width:52px;flex:none;color:var(--dsw-alias-label-tertiary)}
.mm-kv .v{flex:1;color:var(--dsw-alias-label-secondary);word-break:break-all}
.mm-kw{display:flex;gap:5px;flex-wrap:wrap;margin-top:4px}
.mm-kw span{font-size:11px;padding:1px 7px;border-radius:20px;background:var(--dsw-alias-bg-layer-2);
  color:var(--dsw-alias-label-secondary);border:1px solid var(--dsw-alias-border-l1)}
.mm-bars{display:flex;flex-direction:column;gap:7px;padding:12px 14px}
.mm-brow{display:flex;align-items:center;gap:8px;font-size:11.5px}
.mm-brow .nm{width:52px;flex:none;color:var(--dsw-alias-label-secondary)}
.mm-brow .tr{flex:1;height:8px;border-radius:3px;background:var(--dsw-alias-bg-layer-2);overflow:hidden}
.mm-brow .fl{height:100%;border-radius:3px}
.mm-brow .ct{width:56px;flex:none;text-align:right;color:var(--dsw-alias-label-tertiary);font-size:11px}
.mm-error{padding:18px;color:var(--dsw-alias-state-error-primary);font-size:12px;line-height:1.7}
.mm-loading{padding:18px;color:var(--dsw-alias-label-tertiary);font-size:12px}
`

    const fmtInt = (n) => {
      const v = Number(n) || 0
      return v.toLocaleString('zh-CN')
    }
    const fmtTime = (ms) => {
      if (!ms) return '-'
      const d = new Date(ms)
      const p = (x) => String(x).padStart(2, '0')
      return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
    }

    function buildEngine(entries, width, height) {
      const nodes = entries.map((e) => ({
        e,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        ax: 0,
        ay: 0,
        r: 2.4 + Math.min(6, e.importance) * 0.95,
        level: e.level,
      }))
      const present = LEVELS.map((l) => l.key).filter((k) => nodes.some((n) => n.level === k))
      const counts = {}
      for (const k of present) counts[k] = nodes.filter((n) => n.level === k).length
      const weights = {}
      let totalW = 0
      for (const k of present) {
        weights[k] = Math.sqrt(counts[k])
        totalW += weights[k]
      }
      // 大簇先画、小簇后画：数量少的层才不会被密集的教训盖住
      nodes.sort((a, b) => counts[b.level] - counts[a.level])

      const cx = width / 2
      const cy = height / 2
      const byLevel = {}
      for (const n of nodes) {
        if (!byLevel[n.level]) byLevel[n.level] = []
        byLevel[n.level].push(n)
      }

      // 身份居中，其余六层围在外圈：一切都从「我是谁」长出去
      const anchors = {}
      const hasSoul = present.includes('soul')
      if (hasSoul) {
        anchors.soul = { x: cx, y: cy, spread: 20 + Math.sqrt(counts.soul) * 4.5 }
      }
      const others = present.filter((k) => k !== 'soul')
      const otherW = others.reduce((s, k) => s + Math.sqrt(counts[k]), 0) || 1
      const R = Math.min(width, height) * 0.36
      let acc = -Math.PI / 2
      for (const key of others) {
        const share = Math.sqrt(counts[key]) / otherW
        const mid = acc + share * Math.PI
        acc += share * Math.PI * 2
        const rad = R * (0.86 + 0.42 * share * others.length * 0.32)
        anchors[key] = {
          x: cx + Math.cos(mid) * rad,
          y: cy + Math.sin(mid) * rad * 0.92,
          spread: 22 + Math.sqrt(counts[key]) * 5.8,
        }
      }
      if (!hasSoul) {
        // 没有身份层时，用第一个当中心
        const first = present[0]
        anchors[first] = { x: cx, y: cy, spread: 22 + Math.sqrt(counts[first]) * 5.4 }
      }

      // 层内再按项目分组：同一件事的记忆聚成一小团，位置本身就是「事情」
      const edges = []
      const groupRings = []
      for (const key of present) {
        const a = anchors[key]
        const arr = byLevel[key]
        const groups = new Map()
        for (const n of arr) {
          const gk = (n.e.project || '').trim() || '(未标记)'
          if (!groups.has(gk)) groups.set(gk, [])
          groups.get(gk).push(n)
        }
        const list = [...groups.entries()].sort((x, y) => y[1].length - x[1].length)
        list.forEach(([gk, members], gi) => {
          let gx = a.x
          let gy = a.y
          if (list.length > 1) {
            // 组心用黄金角螺旋由内向外铺满，别摆成一圈空心的
            const gang = gi * 2.399963229728653 - Math.PI / 2
            const gr = a.spread * 0.62 * Math.sqrt((gi + 0.6) / list.length)
            gx = a.x + Math.cos(gang) * gr
            gy = a.y + Math.sin(gang) * gr * 0.94
          }
          members.sort((x, y) => (y.e.importance - x.e.importance) || ((y.e.updatedAt || 0) - (x.e.updatedAt || 0)))
          const inner = 7 + Math.sqrt(members.length) * 3.4
          members.forEach((n, i) => {
            const ang = i * 2.399963229728653
            const rr = inner * Math.sqrt((i + 0.5) / Math.max(1, members.length))
            n.x = gx + Math.cos(ang) * rr
            n.y = gy + Math.sin(ang) * rr
            n.gx = gx
            n.gy = gy
          })
          groupRings.push({ x: gx, y: gy, r: inner + 3, level: key, name: gk, size: members.length })
          if (members.length > 1) {
            const lim = Math.min(members.length - 1, 14)
            for (let i = 0; i < lim; i++) edges.push([members[i], members[i + 1]])
          }
        })
      }
      // 归心线：每层的锚点、每个项目团，各牵一条线回到身份
      const spokes = []
      const hub = anchors.soul || anchors[present[0]]
      if (hub) {
        for (const key of others) {
          const a = anchors[key]
          if (!a) continue
          spokes.push({ x1: a.x, y1: a.y, level: key, wide: true })
        }
        for (const g of groupRings) {
          if (g.level === 'soul') continue
          spokes.push({ x1: g.x, y1: g.y, level: g.level, wide: false })
        }
      }
      return {
        nodes,
        edges,
        anchors,
        present,
        byLevel,
        groupRings,
        spokes,
        phase: 'idle',
        iter: 150,
        dirty: true,
        transform: { scale: 1, tx: 0, ty: 0 },
      }
    }

    function normalizeTransform(eng, width, height) {
      if (eng.nodes.length === 0) return
      let minX = Infinity
      let minY = Infinity
      let maxX = -Infinity
      let maxY = -Infinity
      for (const n of eng.nodes) {
        if (n.x < minX) minX = n.x
        if (n.y < minY) minY = n.y
        if (n.x > maxX) maxX = n.x
        if (n.y > maxY) maxY = n.y
      }
      const pad = 46
      const w = Math.max(1, maxX - minX)
      const hgt = Math.max(1, maxY - minY)
      const scale = Math.min((width - pad * 2) / w, (height - pad * 2) / hgt, 2.4)
      const tx = (width - (maxX + minX) * scale) / 2
      const ty = (height - (maxY + minY) * scale) / 2
      eng.transform = { scale, tx, ty }
    }

    function hexAlpha(hex, a) {
      const m = /^#?([0-9a-f]{6})$/i.exec(String(hex))
      if (!m) return `rgba(150,166,189,${a})`
      const n = parseInt(m[1], 16)
      return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`
    }

    function matchEntry(e, q) {
      if (!q) return true
      const s = q.toLowerCase()
      if (e.content.toLowerCase().includes(s)) return true
      if (e.project.toLowerCase().includes(s)) return true
      if (e.title.toLowerCase().includes(s)) return true
      for (const k of e.keywords) if (k.toLowerCase().includes(s)) return true
      return false
    }

    function mergeAll(records, workspaces) {
      const seen = new Map()
      const perWorkspace = []
      const titles = workspaces.map((w) => w.title || w.path)
      for (let i = 0; i < records.length; i++) {
        const r = records[i]
        if (!r || r.ok !== true) continue
        const title = r.workspaceTitle || titles[i]
        perWorkspace.push({
          title,
          path: r.workspace || workspaces[i].path,
          active: r.totals ? r.totals.active : 0,
          chars: r.totals ? r.totals.chars : 0,
        })
        for (const e of r.entries || []) {
          const prev = seen.get(e.id)
          if (prev === undefined || (e.updatedAt || 0) > (prev.updatedAt || 0)) {
            seen.set(e.id, Object.assign({}, e, { ws: title }))
          }
        }
      }
      const entries = [...seen.values()]
      const active = entries.filter((e) => e.status === 'active')
      const chars = active.reduce((s, e) => s + e.chars, 0)
      const pinned = active.filter((e) => e.level === 'soul' || e.level === 'user' || e.level === 'rules' || e.importance >= 4)
      const pinnedChars = pinned.reduce((s, e) => s + e.chars, 0)
      const layers = LEVELS.map((l) => {
        const inL = entries.filter((e) => e.level === l.key)
        const act = inL.filter((e) => e.status === 'active')
        return {
          name: l.key,
          active: act.length,
          chars: act.reduce((s, e) => s + e.chars, 0),
          stale: inL.filter((e) => e.status === 'stale').length,
          archived: 0,
        }
      }).filter((l) => l.active > 0 || l.stale > 0)
      const projMap = new Map()
      for (const e of active) {
        const key = (e.project || '').trim() || '(未标记)'
        projMap.set(key, (projMap.get(key) || 0) + 1)
      }
      const projects = [...projMap.entries()]
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count)
      return {
        ok: true,
        scope: 'all',
        workspace: '__all__',
        workspaceTitle: '全部工作区',
        workspaces: workspaces.map((w) => ({ path: w.path, title: w.title })),
        entries,
        layers,
        projects,
        dreams: [],
        perWorkspace,
        totals: {
          active: active.length,
          chars,
          pinned: pinned.length,
          pinnedChars,
          ratio: chars > 0 ? pinnedChars / chars : 0,
        },
      }
    }

    function layoutRings(entries, width, height) {
      const nodes = entries.map((e) => ({
        e,
        x: 0,
        y: 0,
        r: 2.2 + Math.min(6, e.importance) * 0.8,
        level: e.level,
      }))
      const byLevel = {}
      for (const n of nodes) {
        if (!byLevel[n.level]) byLevel[n.level] = []
        byLevel[n.level].push(n)
      }
      const present = LEVELS.map((l) => l.key).filter((k) => byLevel[k] !== undefined)
      const counts = {}
      for (const k of present) counts[k] = byLevel[k].length
      // 身份最内，其余按条数由少到多向外：外圈周长长，给最大的教训
      const rest = present.filter((k) => k !== 'soul').sort((a, b) => counts[a] - counts[b])
      const order = present.includes('soul') ? ['soul', ...rest] : rest
      const cx = width / 2
      const cy = height / 2
      const maxR = Math.min(width, height) * 0.47
      const minR = Math.max(26, maxR * 0.15)
      const total = nodes.length || 1
      const kArea = (maxR * maxR - minR * minR) / total
      const rings = []
      const spokes = []
      let r0 = minR
      for (const key of order) {
        const arr = byLevel[key]
        const n = arr.length
        const r1 = Math.sqrt(r0 * r0 + n * kArea)
        const band = Math.max(9, r1 - r0)
        const rMid = (r0 + r1) / 2
        const rows = Math.max(1, Math.ceil((n * 7) / (2 * Math.PI * Math.max(1, rMid))))
        arr.sort((a, b) => String(a.e.project || '').localeCompare(String(b.e.project || '')))
        const perRow = Math.max(1, Math.ceil(n / rows))
        arr.forEach((node, i) => {
          const row = Math.min(rows - 1, Math.floor(i / perRow))
          const col = i % perRow
          const ang = (col / perRow) * Math.PI * 2 - Math.PI / 2 + row * (Math.PI / perRow)
          const rr = r0 + ((row + 0.5) / rows) * band
          node.x = cx + Math.cos(ang) * rr
          node.y = cy + Math.sin(ang) * rr
          node.ang = ang
        })
        rings.push({ level: key, r0, r1, count: n, rows })
        // 项目段：同项目的节点连一段弧，再牵一条线回中心
        const segs = new Map()
        for (const node of arr) {
          const gk = (node.e.project || '').trim() || '(未标记)'
          if (!segs.has(gk)) segs.set(gk, [])
          segs.get(gk).push(node)
        }
        for (const members of segs.values()) {
          if (members.length < 2) continue
          let sx = 0
          let sy = 0
          for (const m of members) {
            sx += m.x
            sy += m.y
          }
          sx /= members.length
          sy /= members.length
          spokes.push({ x1: sx, y1: sy, level: key, wide: false })
        }
        r0 = r1
      }
      return {
        mode: 'rings',
        nodes,
        edges: [],
        anchors: {},
        present,
        byLevel,
        groupRings: [],
        rings,
        spokes,
        phase: 'idle',
        iter: 150,
        dirty: true,
        transform: { scale: 1, tx: 0, ty: 0 },
      }
    }

    function MemoryMap() {
      const [data, setData] = useState(null)
      const [error, setError] = useState('')
      const [loading, setLoading] = useState(true)
      const [ws, setWs] = useState('')
      const [query, setQuery] = useState('')
      const [hidden, setHidden] = useState(() => new Set())
      const [selected, setSelected] = useState(null)
      const [hover, setHover] = useState(null)
      const [layoutDone, setLayoutDone] = useState(false)
      const [layoutMode, setLayoutMode] = useState(() => {
        try {
          const saved = window.localStorage.getItem('memory-map:layout')
          return saved === 'rings' ? 'rings' : 'star'
        } catch {
          return 'star'
        }
      })

      const wrapRef = useRef(null)
      const canvasRef = useRef(null)
      const engineRef = useRef(null)
      const dragRef = useRef(null)
      const sizeRef = useRef({ w: 0, h: 0 })
      const viewRef = useRef({ dirty: true })
      const stateRef = useRef({ hidden, query, selected })

      useEffect(() => {
        stateRef.current = { hidden, query, selected }
        viewRef.current.dirty = true
      }, [hidden, query, selected])

      const load = useCallback(async (targetWs) => {
        setLoading(true)
        setError('')
        try {
          if (targetWs === '__all__' || !targetWs) {
            const meta = await (await fetch('/memory-map/data?meta=1', { cache: 'no-store' })).json()
            const list = (meta && meta.workspaces) || []
            const records = await Promise.all(
              list.map((w) =>
                fetch(`/memory-map/data?ws=${encodeURIComponent(w.path)}`, { cache: 'no-store' })
                  .then((r) => r.json())
                  .catch(() => null)),
            )
            const merged = mergeAll(records, list)
            if (merged.entries.length === 0) {
              setError('所有工作区的记忆库都读不到')
              setData(null)
            } else {
              setData(merged)
              setWs('__all__')
              try {
                window.localStorage.setItem('memory-map:ws', '__all__')
              } catch {
                /* ignore */
              }
            }
          } else {
            const res = await fetch(`/memory-map/data?ws=${encodeURIComponent(targetWs)}`, { cache: 'no-store' })
            const json = await res.json()
            if (!json || json.ok !== true) {
              setError((json && json.error) || '数据读取失败')
              setData(null)
            } else {
              setData(json)
              setWs(json.workspace || '')
              try {
                window.localStorage.setItem('memory-map:ws', json.workspace || '')
              } catch {
                /* ignore */
              }
              setLayoutDone(false)
            }
          }
        } catch (e) {
          setError(e && e.message ? e.message : String(e))
          setData(null)
        } finally {
          setLoading(false)
        }
      }, [])

      useEffect(() => {
        let saved = ''
        try {
          saved = window.localStorage.getItem('memory-map:ws') || '__all__'
        } catch {
          saved = '__all__'
        }
        void load(saved)
      }, [load])

      // 构建布局引擎
      useEffect(() => {
        if (!data) {
          engineRef.current = null
          return
        }
        const el = wrapRef.current
        const w = Math.max(320, el ? el.clientWidth : 900)
        const hh = Math.max(320, el ? el.clientHeight : 560)
        sizeRef.current = { w, h: hh }
        const visible = data.entries.filter((e) => !hidden.has(e.level))
        const eng = layoutMode === 'rings'
          ? layoutRings(visible, w, hh)
          : buildEngine(visible, w, hh)
        normalizeTransform(eng, w, hh)
        engineRef.current = eng
        setLayoutDone(true)
        viewRef.current.dirty = true
      }, [data, hidden, layoutMode])

      // 渲染循环 + 尺寸监听
      useEffect(() => {
        let raf = 0
        const canvas = canvasRef.current
        const wrap = wrapRef.current
        if (!canvas || !wrap) return undefined

        const resize = () => {
          const dpr = window.devicePixelRatio || 1
          const w = wrap.clientWidth
          const hh = wrap.clientHeight
          sizeRef.current = { w, h: hh }
          canvas.width = Math.max(1, Math.round(w * dpr))
          canvas.height = Math.max(1, Math.round(hh * dpr))
          canvas.style.width = `${w}px`
          canvas.style.height = `${hh}px`
          viewRef.current.dirty = true
        }
        resize()
        const ro = new ResizeObserver(resize)
        ro.observe(wrap)

        const draw = () => {
          const eng = engineRef.current
          const ctx = canvas.getContext('2d')
          if (!ctx) return
          const dpr = window.devicePixelRatio || 1
          const { w, h: hh } = sizeRef.current
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
          ctx.clearRect(0, 0, w, hh)
          if (!eng || eng.nodes.length === 0) return
          const { scale, tx, ty } = eng.transform
          const cur = stateRef.current
          const hasQuery = cur.query.trim().length > 0
          const selectedId = cur.selected ? cur.selected.id : null

          if (eng.mode === 'rings') {
            const ccx = (sizeRef.current.w / 2) * scale + tx
            const ccy = (sizeRef.current.h / 2) * scale + ty
            // 环带底
            for (const ring of eng.rings) {
              const rMid = ((ring.r0 + ring.r1) / 2) * scale
              const lw = Math.max(1, (ring.r1 - ring.r0) * scale)
              const col = LEVEL_COLOR[ring.level]
              ctx.beginPath()
              ctx.arc(ccx, ccy, rMid, 0, Math.PI * 2)
              ctx.strokeStyle = hexAlpha(col, 0.075)
              ctx.lineWidth = lw
              ctx.stroke()
              ctx.beginPath()
              ctx.arc(ccx, ccy, ring.r1 * scale, 0, Math.PI * 2)
              ctx.strokeStyle = hexAlpha(col, 0.17)
              ctx.lineWidth = 0.8
              ctx.stroke()
            }
            // 项目段的归心线
            for (const sp of eng.spokes || []) {
              ctx.globalAlpha = 0.045
              ctx.strokeStyle = LEVEL_COLOR[sp.level] || '#93a6bd'
              ctx.lineWidth = 0.6
              ctx.beginPath()
              ctx.moveTo(sp.x1 * scale + tx, sp.y1 * scale + ty)
              ctx.lineTo(ccx, ccy)
              ctx.stroke()
            }
            ctx.globalAlpha = 1
            // 节点
            for (const n of eng.nodes) {
              const sx = n.x * scale + tx
              const sy = n.y * scale + ty
              if (sx < -20 || sy < -20 || sx > w + 20 || sy > hh + 20) continue
              const isSel = selectedId !== null && n.e.id === selectedId
              const hit = !hasQuery || matchEntry(n.e, cur.query)
              const rad = Math.max(1.8, n.r * Math.sqrt(Math.max(scale, 0.5)))
              ctx.globalAlpha = hit ? 0.95 : 0.09
              ctx.fillStyle = LEVEL_COLOR[n.level] || '#93a6bd'
              ctx.beginPath()
              ctx.arc(sx, sy, rad, 0, Math.PI * 2)
              ctx.fill()
              if (isSel) {
                ctx.globalAlpha = 1
                ctx.beginPath()
                ctx.arc(sx, sy, rad + 6, 0, Math.PI * 2)
                ctx.strokeStyle = '#ffffff'
                ctx.lineWidth = 1.8
                ctx.stroke()
              }
              ctx.globalAlpha = 1
            }
            // 层名（环带正上方）
            ctx.font = '600 11.5px "Microsoft YaHei UI", system-ui, sans-serif'
            ctx.textAlign = 'center'
            for (const ring of eng.rings) {
              const yy = ccy - ((ring.r0 + ring.r1) / 2) * scale
              if (yy < 8 || yy > hh - 4) continue
              const label = `${LEVEL_CN[ring.level]} ${ring.count}`
              ctx.lineWidth = 3.5
              ctx.strokeStyle = 'rgba(8,10,14,0.92)'
              ctx.strokeText(label, ccx, yy + 4)
              ctx.globalAlpha = 0.95
              ctx.fillStyle = LEVEL_COLOR[ring.level]
              ctx.fillText(label, ccx, yy + 4)
              ctx.globalAlpha = 1
            }
            ctx.textAlign = 'start'
            return
          }

          // 项目组（同一件事的一小团）
          for (const g of eng.groupRings) {
            if (g.size < 3) continue
            const gx = g.x * scale + tx
            const gy = g.y * scale + ty
            const rr = g.r * scale
            if (gx + rr < 0 || gy + rr < 0 || gx - rr > w || gy - rr > hh) continue
            ctx.globalAlpha = 0.06
            ctx.fillStyle = LEVEL_COLOR[g.level]
            ctx.beginPath()
            ctx.arc(gx, gy, rr, 0, Math.PI * 2)
            ctx.fill()
            ctx.globalAlpha = 0.14
            ctx.strokeStyle = LEVEL_COLOR[g.level]
            ctx.lineWidth = 0.8
            ctx.stroke()
            ctx.globalAlpha = 1
          }

          // 归心线（先画，压在底层）
          if (eng.spokes) {
            const hubA = eng.anchors.soul || eng.anchors[eng.present[0]]
            if (hubA) {
              const hx = hubA.x * scale + tx
              const hy = hubA.y * scale + ty
              for (const sp of eng.spokes) {
                const sx2 = sp.x1 * scale + tx
                const sy2 = sp.y1 * scale + ty
                ctx.globalAlpha = sp.wide ? 0.21 : 0.055
                ctx.strokeStyle = LEVEL_COLOR[sp.level] || '#93a6bd'
                ctx.lineWidth = sp.wide ? 1.3 : 0.6
                ctx.beginPath()
                ctx.moveTo(sx2, sy2)
                ctx.lineTo(hx, hy)
                ctx.stroke()
              }
              ctx.globalAlpha = 1
            }
          }

          // 边
          ctx.strokeStyle = 'rgba(150,168,192,0.28)'
          ctx.lineWidth = 0.8
          ctx.beginPath()
          for (const [a, b] of eng.edges) {
            const ax = a.x * scale + tx
            const ay = a.y * scale + ty
            const bx = b.x * scale + tx
            const by = b.y * scale + ty
            ctx.moveTo(ax, ay)
            ctx.lineTo(bx, by)
          }
          ctx.stroke()

          // 层云（每层的势力范围）
          for (const key of eng.present) {
            const a = eng.anchors[key]
            const ax = a.x * scale + tx
            const ay = a.y * scale + ty
            const rad = (a.spread + 16) * scale
            if (ax + rad < 0 || ay + rad < 0 || ax - rad > w || ay - rad > hh) continue
            const grd = ctx.createRadialGradient(ax, ay, rad * 0.15, ax, ay, rad)
            const col = LEVEL_COLOR[key]
            const isHub = key === 'soul'
            grd.addColorStop(0, hexAlpha(col, isHub ? 0.3 : 0.16))
            grd.addColorStop(1, hexAlpha(col, isHub ? 0.07 : 0.02))
            ctx.globalAlpha = 1
            ctx.fillStyle = grd
            ctx.beginPath()
            ctx.arc(ax, ay, rad, 0, Math.PI * 2)
            ctx.fill()
          }

          // 节点
          for (const n of eng.nodes) {
            const sx = n.x * scale + tx
            const sy = n.y * scale + ty
            if (sx < -20 || sy < -20 || sx > w + 20 || sy > hh + 20) continue
            const isSel = selectedId !== null && n.e.id === selectedId
            const hit = !hasQuery || matchEntry(n.e, cur.query)
            const alpha = hit ? 0.95 : 0.1
            const color = LEVEL_COLOR[n.level] || '#93a6bd'
            const rad = Math.max(2.2, n.r * Math.sqrt(Math.max(scale, 0.55)))
            ctx.globalAlpha = alpha
            ctx.beginPath()
            ctx.arc(sx, sy, rad, 0, Math.PI * 2)
            ctx.fillStyle = color
            ctx.fill()
            if (n.e.importance >= 4) {
              ctx.globalAlpha = alpha * 0.55
              ctx.beginPath()
              ctx.arc(sx, sy, rad + 2.4, 0, Math.PI * 2)
              ctx.strokeStyle = color
              ctx.lineWidth = 1
              ctx.stroke()
            }
            if (isSel) {
              ctx.globalAlpha = 1
              ctx.beginPath()
              ctx.arc(sx, sy, rad + 6, 0, Math.PI * 2)
              ctx.strokeStyle = '#ffffff'
              ctx.lineWidth = 1.8
              ctx.stroke()
            }
            ctx.globalAlpha = 1
          }

          // 层名（锚点位置）—— 画在节点之上，带描边保证可读
          ctx.font = '600 12px "Microsoft YaHei UI", system-ui, sans-serif'
          ctx.textAlign = 'center'
          for (const key of eng.present) {
            const a = eng.anchors[key]
            const ax = a.x * scale + tx
            const ay = a.y * scale + ty - 16
            if (ax < -60 || ay < -20 || ax > w + 60 || ay > hh + 20) continue
            const count = eng.byLevel[key] ? eng.byLevel[key].length : 0
            const label = `${LEVEL_CN[key]} ${count}`
            ctx.lineWidth = 3.5
            ctx.strokeStyle = 'rgba(8,10,14,0.9)'
            ctx.strokeText(label, ax, ay)
            ctx.globalAlpha = 0.95
            ctx.fillStyle = LEVEL_COLOR[key]
            ctx.fillText(label, ax, ay)
            ctx.globalAlpha = 1
          }
          ctx.textAlign = 'start'
        }

        const tick = () => {
          const eng = engineRef.current
          const { w, h: hh } = sizeRef.current
          if (eng) {
            if (eng.phase === 'layout') {
              normalizeTransform(eng, w, hh)
              eng.phase = 'idle'
              setLayoutDone(true)
              eng.dirty = true
            }
            if (eng.dirty || viewRef.current.dirty) {
              draw()
              eng.dirty = false
              viewRef.current.dirty = false
            }
          }
          raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
        return () => {
          cancelAnimationFrame(raf)
          ro.disconnect()
        }
      }, [data])

      const hitTest = useCallback((clientX, clientY) => {
        const eng = engineRef.current
        const wrap = wrapRef.current
        if (!eng || !wrap) return null
        const rect = wrap.getBoundingClientRect()
        const mx = clientX - rect.left
        const my = clientY - rect.top
        const { scale, tx, ty } = eng.transform
        let best = null
        let bestD = 14
        for (const n of eng.nodes) {
          const sx = n.x * scale + tx
          const sy = n.y * scale + ty
          const d = Math.hypot(sx - mx, sy - my)
          if (d < bestD) {
            bestD = d
            best = n
          }
        }
        return best
      }, [])

      const onMouseDown = useCallback((ev) => {
        const canvas = canvasRef.current
        const eng = engineRef.current
        if (!canvas || !eng) return
        dragRef.current = {
          x: ev.clientX,
          y: ev.clientY,
          moved: false,
          tx: eng.transform.tx,
          ty: eng.transform.ty,
        }
        canvas.classList.add('dragging')
      }, [])

      const onMouseMove = useCallback((ev) => {
        const eng = engineRef.current
        const drag = dragRef.current
        if (drag && eng) {
          const dx = ev.clientX - drag.x
          const dy = ev.clientY - drag.y
          if (Math.abs(dx) > 3 || Math.abs(dy) > 3) drag.moved = true
          if (drag.moved) {
            eng.transform.tx = drag.tx + dx
            eng.transform.ty = drag.ty + dy
            viewRef.current.dirty = true
            return
          }
        }
        const node = hitTest(ev.clientX, ev.clientY)
        if (node) {
          const rect = wrapRef.current.getBoundingClientRect()
          setHover({
            id: node.e.id,
            x: ev.clientX - rect.left + 14,
            y: ev.clientY - rect.top + 14,
            text: node.e.content.replace(/\s+/g, ' ').slice(0, 90),
            level: node.e.level,
          })
        } else if (hover) {
          setHover(null)
        }
      }, [hitTest, hover])

      const onMouseUp = useCallback((ev) => {
        const drag = dragRef.current
        dragRef.current = null
        const canvas = canvasRef.current
        if (canvas) canvas.classList.remove('dragging')
        if (drag && !drag.moved) {
          const node = hitTest(ev.clientX, ev.clientY)
          setSelected(node ? node.e : null)
        }
      }, [hitTest])

      const onWheel = useCallback((ev) => {
        const eng = engineRef.current
        const wrap = wrapRef.current
        if (!eng || !wrap) return
        ev.preventDefault()
        const rect = wrap.getBoundingClientRect()
        const mx = ev.clientX - rect.left
        const my = ev.clientY - rect.top
        const t = eng.transform
        const factor = ev.deltaY < 0 ? 1.12 : 1 / 1.12
        const next = Math.min(4, Math.max(0.25, t.scale * factor))
        const k = next / t.scale
        t.tx = mx - (mx - t.tx) * k
        t.ty = my - (my - t.ty) * k
        t.scale = next
        viewRef.current.dirty = true
      }, [])

      const toggleLayer = useCallback((key) => {
        setHidden((prev) => {
          const next = new Set(prev)
          if (next.has(key)) next.delete(key)
          else next.add(key)
          return next
        })
      }, [])

      const resetView = useCallback(() => {
        const eng = engineRef.current
        if (!eng) return
        normalizeTransform(eng, sizeRef.current.w, sizeRef.current.h)
        viewRef.current.dirty = true
      }, [])

      const layerStats = useMemo(() => {
        if (!data) return []
        return data.layers
      }, [data])

      if (loading) {
        return h('div', { className: 'mm-root' }, h('style', null, CSS), h('div', { className: 'mm-loading' }, '读取记忆库…'))
      }
      if (error) {
        return h('div', { className: 'mm-root' },
          h('style', null, CSS),
          h('div', { className: 'mm-error' }, `记忆图谱打不开：${error}`),
          h('button', { className: 'mm-btn', style: { marginLeft: 18 }, onClick: () => load(ws) }, '重试'))
      }
      if (!data) {
        return h('div', { className: 'mm-root' }, h('style', null, CSS), h('div', { className: 'mm-loading' }, '没有数据'))
      }

      const t = data.totals
      const maxLayer = Math.max(1, ...layerStats.map((l) => l.active))

      return h('div', { className: 'mm-root' },
        h('style', null, CSS),
        h('div', { className: 'mm-bar' },
          h('span', { className: 'mm-title' }, '记忆图谱'),
          h('select', {
            className: 'mm-sel',
            value: ws,
            onChange: (ev) => load(ev.target.value),
            title: '切换工作区',
          },
            h('option', { value: '__all__' }, `全部工作区（${
              data.scope === 'all' && data.perWorkspace ? data.perWorkspace.length : (data.workspaces ? data.workspaces.length : 0)
            } 个库合并）`),
            (data.workspaces || []).map((w) => h('option', { key: w.path, value: w.path }, w.title || w.path))),
          h('input', {
            className: 'mm-search',
            placeholder: '搜内容 / 关键词 / 项目',
            value: query,
            onChange: (ev) => setQuery(ev.target.value),
          }),
          h('div', { className: 'mm-chips' },
            LEVELS.filter((l) => layerStats.some((s) => s.name === l.key)).map((l) => {
              const off = hidden.has(l.key)
              return h('button', {
                key: l.key,
                className: `mm-chip ${off ? 'off' : 'on'}`,
                onClick: () => toggleLayer(l.key),
                title: off ? `显示 ${l.label}` : `隐藏 ${l.label}`,
              }, h('span', { className: 'dot', style: { background: l.color } }), l.label)
            })),
          h('button', { className: 'mm-btn', onClick: resetView, title: '回到全图' }, '全图'),
          h('button', {
            className: 'mm-btn',
            onClick: () => setLayoutMode((m) => {
              const next = m === 'star' ? 'rings' : 'star'
              try {
                window.localStorage.setItem('memory-map:layout', next)
              } catch {
                /* ignore */
              }
              return next
            }),
            title: '在星图与同心圆之间切换',
          }, layoutMode === 'star' ? '同心圆' : '星图'),
          h('button', { className: 'mm-btn', onClick: () => load(ws) }, '刷新')),

        h('div', { className: 'mm-body' },
          h('div', { className: 'mm-canvas-wrap', ref: wrapRef },
            h('canvas', {
              ref: canvasRef,
              className: 'mm-canvas',
              onMouseDown,
              onMouseMove,
              onMouseUp,
              onMouseLeave: () => { dragRef.current = null; setHover(null) },
              onWheel,
            }),
            hover
              ? h('div', { className: 'mm-tip', style: { left: hover.x, top: hover.y } },
                  h('div', { style: { color: LEVEL_COLOR[hover.level], fontSize: 10.5, marginBottom: 2 } }, LEVEL_CN[hover.level] || hover.level),
                  hover.text)
              : null,
            h('div', { className: 'mm-hint' },
              layoutDone ? '点节点看详情 · 拖动平移 · 滚轮缩放' : '布局计算中…'),
            h('div', { className: 'mm-stat' },
              data.scope === 'all' && data.perWorkspace
                ? `${data.perWorkspace.length} 个库合并 · `
                : '',
              `${fmtInt(t.active)} 条 · ${fmtInt(t.chars)} 字`,
              h('br'),
              `常驻 ${fmtInt(t.pinned)} 条 / ${fmtInt(t.pinnedChars)} 字（${(t.ratio * 100).toFixed(1)}%）`)),

          h('aside', { className: 'mm-side' },
            selected
              ? h('div', { style: { display: 'flex', flexDirection: 'column', minHeight: 0, flex: 1 } },
                  h('div', { className: 'mm-side-head' },
                    h('span', { className: 'lv', style: { color: LEVEL_COLOR[selected.level], borderColor: LEVEL_COLOR[selected.level] + '55' } },
                      LEVEL_CN[selected.level] || selected.level),
                    h('span', { style: { fontSize: 11, color: 'var(--dsw-alias-label-tertiary)' } },
                      `重要度 ${selected.importance} · ${selected.status}`)),
                  h('div', { className: 'mm-side-body' },
                    h('div', { className: 'mm-content' }, selected.content),
                    selected.project ? h('div', { className: 'mm-kv' }, h('span', { className: 'k' }, '项目'), h('span', { className: 'v' }, selected.project)) : null,
                    data.scope === 'all' && selected.ws
                      ? h('div', { className: 'mm-kv' }, h('span', { className: 'k' }, '来源'), h('span', { className: 'v' }, selected.ws))
                      : null,
                    selected.subcategory ? h('div', { className: 'mm-kv' }, h('span', { className: 'k' }, '子类'), h('span', { className: 'v' }, selected.subcategory)) : null,
                    selected.goal ? h('div', { className: 'mm-kv' }, h('span', { className: 'k' }, '目标'), h('span', { className: 'v' }, selected.goal)) : null,
                    h('div', { className: 'mm-kv' }, h('span', { className: 'k' }, '命中'), h('span', { className: 'v' }, String(selected.hitCount))),
                    h('div', { className: 'mm-kv' }, h('span', { className: 'k' }, '更新'), h('span', { className: 'v' }, fmtTime(selected.updatedAt || selected.createdAt))),
                    h('div', { className: 'mm-kv' }, h('span', { className: 'k' }, 'id'), h('span', { className: 'v', style: { fontSize: 11, opacity: 0.7 } }, selected.id)),
                    selected.keywords.length > 0
                      ? h('div', { style: { marginTop: 10 } },
                          h('div', { style: { fontSize: 11.5, color: 'var(--dsw-alias-label-tertiary)', marginBottom: 4 } }, '关键词'),
                          h('div', { className: 'mm-kw' }, selected.keywords.map((k, i) => h('span', { key: i }, k))))
                      : null))
              : h('div', { className: 'mm-side-empty' },
                  '点一个节点，看它写了什么。',
                  h('div', { className: 'mm-bars' },
                    layerStats.map((l) => h('div', { key: l.name, className: 'mm-brow' },
                      h('span', { className: 'nm' }, LEVEL_CN[l.name] || l.name),
                      h('div', { className: 'tr' },
                        h('div', { className: 'fl', style: { width: `${Math.max(2, (l.active / maxLayer) * 100)}%`, background: LEVEL_COLOR[l.name] } })),
                      h('span', { className: 'ct' }, fmtInt(l.active)))))))))
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        let dispose = null
        const register = () => {
          try {
            dispose = ctx.slots.register({
              name: 'conversation.view',
              id: 'memory-map',
              order: 40,
              label: () => '记忆',
            }, MemoryMap)
          } catch (error) {
            console.info('[memory-map] conversation.view 尚未声明，等 inject 回调再挂：', error && error.message ? error.message : error)
          }
        }
        const off = ctx.slots.inject('conversation.view', () => {
          register()
        })
        return () => {
          try {
            off()
          } catch {
            /* ignore */
          }
          try {
            if (dispose) dispose()
          } catch {
            /* ignore */
          }
        }
      },
    }
  },
})
