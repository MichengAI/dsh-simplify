## 简体中文

- 对齐官方最新 DSH `0.2.3-alpha.4` 宿主环境（`@deepseek-ai/cordis` `4.2.0-alpha.3`），更新开发依赖与全量 9 份多语言说明书中的兼容版本列表，并完成全系已支持宿主版本（`0.2.2-rc.1` 至 `0.2.3-alpha.4`）兼容性回归与真实 `dsh web` 宿主验证。
- 强化 `tests/peers.test.mjs` 的开发依赖校验，改为自动覆盖全部 `@deepseek-ai/dsh-*` 开发依赖，避免后续升级宿主版本时出现局部漏改。

[English](CHANGELOG.md)

## English

- Align with official DSH `0.2.3-alpha.4` host environment (`@deepseek-ai/cordis` `4.2.0-alpha.3`); update development dependencies and compatibility lists across all 9 localized READMEs, and complete compatibility regression across all supported hosts (`0.2.2-rc.1` through `0.2.3-alpha.4`) plus live `dsh web` verification.
- Expand dependency validation in `tests/peers.test.mjs` to check every `@deepseek-ai/dsh-*` development dependency automatically, preventing partial version drift on future host upgrades.

[简体中文](CHANGELOG.zh-CN.md)
