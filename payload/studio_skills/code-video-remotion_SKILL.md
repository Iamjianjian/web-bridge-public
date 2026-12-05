---
name: code-video-remotion
description: >-
  基于本地 Remotion 双画幅母版工程制作代码驱动视频（VibeMotion / MG 动效 / 科技科普 / 数据可视化 / 产品演示 / 后期包装）。
  Use when creating or editing programmatic videos in G:\AI_Video_Studio\01_Code_Video\remotion-studio,
  rendering 16:9 or 9:16 MP4 from React/TypeScript, batch-generating videos from JSON data, or extending reusable motion components.
---

# Code Video（Remotion 双画幅代码视频工作流）

本 Skill 驱动 `G:\AI_Video_Studio\01_Code_Video\remotion-studio` 母版工程，以 React/TypeScript 确定性渲染 16:9 横屏与 9:16 竖屏高质量动效视频。

## 资产单一事实来源

- **母版工程根目录**：`G:\AI_Video_Studio\01_Code_Video\remotion-studio`
- **共享素材总索引**：`G:\AI_Video_Studio\ASSET_INDEX.md`（字体、音效、BGM、色板统一存放于 `G:\AI_Video_Studio\00_Assets\`，通过 `npm run sync-assets` 同步进 `public/assets/`）
- **最终成片导出目录**：`G:\AI_Video_Studio\99_Exports\`
- **排版、动效与安全区视觉规范**：见 [references/design_rules.md](./references/design_rules.md)（每次新建视频或组件时先读取）

## 执行步骤

### 1. 规划分镜与帧数预算
- 确定画幅（默认同时注册 `16:9` `1920x1080` 与 `9:16` `1080x1920` 两个 `<Composition>`，30fps）与视觉主题（`obsidian-tech` / `dune-cinema` / `editorial-light` / `emerald-terminal`）。
- 精确核算总帧数：使用 `TransitionSeries` 时，总时长 = 各 Scene 帧数之和 − 所有转场重叠帧数之和。
- 规划音频轨：选定 BGM 并为开场、转场、卡片弹出、代码高亮、落版分别对齐 SFX 触发帧。

### 2. 复用组件编写 Composition
- 优先复用 `src/lib/`（`useStudioFonts`、`useStudioLayout`、`getTheme`）与 `src/components/`（`StudioBackground`、`KineticTitle`、`GlassCard`、`MetricBar`、`CodeWindow`、`SubtitlePill`、`AudioLayer`）。
- 在 `src/compositions/<ProjectName>.tsx` 中把文案、数据、主题抽离为强类型 Props（`defaultProps`），便于后续通过 `--props` 传入 JSON 批量换皮渲染。
- 在 `src/Root.tsx` 中注册双画幅 `<Composition>`。
- 若新增了通用动效组件，放入 `src/components/` 并保持横竖屏自适应。

### 3. 同步素材、类型校验与静帧预检
```powershell
Set-Location 'G:\AI_Video_Studio\01_Code_Video\remotion-studio'
npm run sync-assets
npm run typecheck
```
渲染整片前，先抽取 1–2 个关键高密度帧快速验版（毫秒级暴露排版问题）：
```powershell
npx remotion still src/index.ts <CompositionId> G:\AI_Space\video_qc\still_preview.png --frame=<key_frame>
```
用 `read_file` 查看静帧确认无文字截断、元素重叠、安全区越界后再执行整片渲染。

### 4. 渲染最终 MP4 到 `99_Exports`
```powershell
npx remotion render src/index.ts <CompositionId> "G:\AI_Video_Studio\99_Exports\<YYYY-MM-DD_Name_16x9>.mp4" --codec=h264 --pixel-format=yuv420p
```
如需批量 JSON 驱动渲染，附加 `--props="path/to/data.json"`。

### 5. 成片视觉抽帧与规格验收（强制门禁）
调用 `video-post-audio` Skill 的 [inspect_video.py](../../video-post-audio/scripts/inspect_video.py) 对输出的 MP4 执行规格校验并生成 `contact_sheet.png`，用 `read_file` 逐格审查：
- 确认 `universal_playback_ok: true`（H.264 + `yuv420p`）且含有效 AAC 音轨；
- 确认横屏与竖屏所有分镜构图平衡、汉字清晰无错位、过渡自然。

**完成判据**：TypeScript 零报错、MP4 已写入 `G:\AI_Video_Studio\99_Exports\`、`inspect_video.py` 通过且 `contact_sheet.png` 已视觉核验无瑕疵。
