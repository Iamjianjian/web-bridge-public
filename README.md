# web-bridge-relay

专用于 Antigravity web-bridge Skill 向网页版 Gemini 传输代码与资料的**私有中转仓库**。

## 使用说明
- 请务必在 GitHub 将本仓库设为 **Private（私有）**，并在 Gemini 的 GitHub 集成中仅授权本仓库即可。
- payload/ 目录用于存放当前任务要发给网页版 Gemini 的项目源码或资料（可由 wb-relay-push.ps1 自动同步清空并覆盖，也可手动将待分析资料拖入）。
- 实际传输推送到 wb/snapshot 分支，不会污染 main 历史。
- 请勿放入 .env、私钥、Token 或超过 100 MB 的大体积二进制文件。