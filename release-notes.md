## 简体中文

- 对齐官方最新 DSH `0.2.3-alpha.3` 宿主环境，更新开发依赖与多语言说明书中的兼容版本列表，并完成全系已支持宿主版本（`0.2.2-rc.1` 至 `0.2.3-alpha.3`）的兼容性回归验证。
- 强化多版本宿主隔离兼容验证流程，每次运行均在纯净环境中重新解析依赖并校验兼容关系，同时将构建锁文件统一指向官方源地址以提升发布可复现性。

[English](CHANGELOG.md)

## English

- Align with official DSH `0.2.3-alpha.3` host environment; update development dependencies and compatibility lists across localized READMEs, and complete compatibility regression across all supported hosts (`0.2.2-rc.1` through `0.2.3-alpha.3`).
- Enforce clean dependency resolution on every isolated host compatibility check and standardize official registry URLs in build lockfiles for reproducible releases.

[简体中文](CHANGELOG.zh-CN.md)
