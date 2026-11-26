# DSH-MESTV1

DeepSeek Harness 的记忆可视化插件（Memory Atlas）。

把 meow-memory 的七层记忆库画成一张能点、能搜、能过滤的图：层分布、节点地图、单条原文、按层筛选、切工作区。

## 它长什么样

- 会话页签里多出一个「记忆」页
- 七层分组：soul / user / rules / project / fact / lesson / topic
- 每层按重要性、时间摊开，点开一条看原文
- 顶部搜索框即时过滤；可切换工作区（读各工作区自己的库）

## 怎么工作

- **Host 半边**（`index.js`）：只读打开 `<工作区>/.dsh-meow/memory.db`（`node:sqlite`），暴露 `GET /memory-map/data`
  - `?ws=<路径>` 选库，不传用当前会话工作区
  - `?meta=1` 只取层数与元信息
  - `?scope=all` 合并看全部工作区
- **Client 半边**（`client.js`）：注册「记忆」页签，渲染图谱与详情
- **纯只读**：不写库、不动状态；没有库的工作区显示空态

## 安装

在 DSH profile（`~/.dsh/profiles/<profile>`）里：

```json
"dependencies": {
  "@local/memory-map": "link:E:/DSH WORK GROUP/plugins/memory-map"
}
```

```json
"dsh": { "profile": { "bundles": [ ..., "@local/memory-map" ] } }
```

然后 `pnpm install`。

> 注意：如果 `~/.dsh` 是指向别的盘的 junction（比如 `C:\Users\<用户>\.dsh` → `E:\DSH ME`），pnpm 会给 `link:` 依赖建相对符号链接——从 C 盘视角解析会断，插件静默不加载。把链接换成绝对 junction（`mklink /J`）再重启。

## 依赖

- DSH 0.2.x
- Node ≥ 22（`node:sqlite`，无需额外 SQLite 驱动）
- 配套 meow-memory 的七层表结构

## 许可

MIT
