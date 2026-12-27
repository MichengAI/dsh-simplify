## 简体中文

- 适配 DeepSeek Harness `0.4.0-rc.1`：`/simplify`、Git 变更范围识别与斜杠命令界面（含图标与本地化文案）均在 DeepSeek Harness `0.4.0-rc.1` 上实测通过；`0.2.2-rc.1` 起的全部旧宿主行为保持不变。
- 改进新版 DeepSeek Harness 下的多插件共存兼容性：与其他插件共同进行类型检查时，`/simplify` 自定义消息不会再引发类型冲突。
- 同步兼容性说明与使用文档：兼容性矩阵新增 `0.4.0-rc.1`，并同步更新全部多语言 README。

## English

- Added DeepSeek Harness `0.4.0-rc.1` compatibility: `/simplify`, Git change scoping, and the slash command UI (including icon and localized copy) all work normally on DeepSeek Harness `0.4.0-rc.1`, while preserving backward compatibility from `0.2.2-rc.1` onward.
- Improved compatibility with other plugins on newer DeepSeek Harness releases so custom `/simplify` messages do not collide during type checking when plugins are compiled together.
- Updated compatibility matrix and documentation: added `0.4.0-rc.1` to the compatibility matrix and updated all localized READMEs.
