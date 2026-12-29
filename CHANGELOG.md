# Changelog

## 1.0.24 - 2026-12-29

- Added DeepSeek Harness `0.4.0-rc.2` compatibility: `/simplify`, Git change scoping, and the slash command UI (including icon and localized copy) all work normally on DeepSeek Harness `0.4.0-rc.2`, while preserving backward compatibility from `0.2.2-rc.1` onward.
- Updated compatibility verification and documentation: added `0.4.0-rc.2` to the compatibility matrix and updated all localized READMEs.

## 1.0.23 - 2026-12-27

- Added DeepSeek Harness `0.4.0-rc.1` compatibility: `/simplify`, Git change scoping, and the slash command UI (including icon and localized copy) all work normally on DeepSeek Harness `0.4.0-rc.1`, while preserving backward compatibility from `0.2.2-rc.1` onward.
- Improved compatibility with other plugins on newer DeepSeek Harness releases so custom `/simplify` messages do not collide during type checking when plugins are compiled together.
- Updated compatibility matrix and documentation: added `0.4.0-rc.1` to the compatibility matrix and updated all localized READMEs.

## 1.0.22 - 2026-12-26

- Added DeepSeek Harness `0.4.0-alpha.2` compatibility: `/simplify`, Git change scoping, and the slash command UI (including icon and localized copy) all work normally on DeepSeek Harness `0.4.0-alpha.2`, while preserving backward compatibility from `0.2.2-rc.1` onward.
- Updated compatibility matrix and documentation: added `0.4.0-alpha.2` to the compatibility matrix and updated all localized READMEs.

## 1.0.21 - 2026-12-24

- Added DeepSeek Harness `0.4.0-alpha.1` support (and later `0.4.x` releases): `/simplify`, Git change scoping, and slash command UI all work normally on DeepSeek Harness `0.4.0-alpha.1` without requiring routine plugin version bumps, while preserving full backward compatibility from `0.2.2-rc.1` onward.
- Updated compatibility verification and documentation: verified across `0.2.2-rc.1`, `0.2.2-rc.5`, `0.3.0-rc.1`, `0.3.0-rc.2`, `0.3.0-rc.3`, `0.3.0-rc.4`, `0.3.0-rc.5`, and `0.4.0-alpha.1`, with all localized READMEs updated.

## 1.0.20 - 2026-12-18

- Verification baseline moved to DeepSeek Harness `0.3.0-rc.4`: `/simplify`, Git change scoping, and slash command UI all work normally on DeepSeek Harness `0.3.0-rc.4`, preserving backward compatibility from `0.2.2-rc.1` onward.
- Support matrix and documentation updated: compatibility verification covers `0.2.2-rc.1`, `0.2.2-rc.5`, `0.3.0-rc.1`, `0.3.0-rc.2`, `0.3.0-rc.3`, and `0.3.0-rc.4`, with all localized READMEs updated.

## 1.0.19 - 2026-12-16

- Verification baseline moved to DeepSeek Harness `0.3.0-rc.3`: `/simplify`, Git change scoping, and slash command UI all work normally on DeepSeek Harness `0.3.0-rc.3`, preserving backward compatibility from `0.2.2-rc.1` onward.
- Support matrix and documentation updated: compatibility verification covers `0.2.2-rc.1`, `0.2.2-rc.5`, `0.3.0-rc.1`, `0.3.0-rc.2`, and `0.3.0-rc.3`, with all localized READMEs updated.

## 1.0.18 - 2026-12-15

- Verification baseline moved to DeepSeek Harness `0.3.0-rc.2`: `/simplify`, Git change scoping, and slash command UI all work normally on DeepSeek Harness `0.3.0-rc.2`, preserving backward compatibility from `0.2.2-rc.1` onward.
- Support matrix streamlined: compatibility verification now covers milestone hosts `0.2.2-rc.1`, `0.2.2-rc.5`, `0.3.0-rc.1`, and `0.3.0-rc.2`, dropping intermediate alpha releases, with all localized READMEs updated.

[简体中文](CHANGELOG.zh-CN.md)

## 1.0.17 - 2026-12-13

- Verification baseline moved to DeepSeek Harness `0.3.0-rc.1`: `/simplify` and its settings are now developed and verified against the newest `0.3.0` release candidate. Every host from `0.2.2-rc.1` onward keeps working exactly as before.
- Support matrix trimmed to milestone hosts: compatibility is verified on `0.2.2-rc.1`, `0.2.2-rc.5`, `0.2.3-alpha.4` and `0.3.0-rc.1`; the intermediate alpha releases in between are no longer verified separately.

[简体中文](CHANGELOG.zh-CN.md)

## 1.0.16 - 2026-12-12

- Support the new DSH `0.3.0-alpha.1` host (and later `0.3.x` releases): after upgrading DSH, `/simplify` keeps working instead of being reported incompatible and disabled.
- Older hosts are unaffected: every `0.2.x` release from `0.2.2-rc.1` onward stays supported, and same-generation upgrades need no reinstall.
- Verified on four representative hosts (`0.2.2-rc.1`, `0.2.2-rc.5`, `0.2.3-alpha.4`, `0.3.0-alpha.1`), plus a live `dsh web` check that typing `/` shows the Simplify entry with its icon and current-interface-language copy.

[简体中文](CHANGELOG.zh-CN.md)

## 1.0.15 - 2026-12-07

- Align with official DSH `0.2.3-alpha.4` host environment (`@deepseek-ai/cordis` `4.2.0-alpha.3`); update development dependencies and compatibility lists across all 9 localized READMEs, and complete compatibility regression across all supported hosts (`0.2.2-rc.1` through `0.2.3-alpha.4`) plus live `dsh web` verification.
- Expand dependency validation in `tests/peers.test.mjs` to check every `@deepseek-ai/dsh-*` development dependency automatically, preventing partial version drift on future host upgrades.

[简体中文](CHANGELOG.zh-CN.md)

## 1.0.14 - 2026-11-29

- Align with official DSH `0.2.3-alpha.3` host environment; update development dependencies and compatibility lists across localized READMEs, and complete compatibility regression across all supported hosts (`0.2.2-rc.1` through `0.2.3-alpha.3`).
- Enforce clean dependency resolution on every isolated host compatibility check and standardize official registry URLs in build lockfiles for reproducible releases.

[简体中文](CHANGELOG.zh-CN.md)

## 1.0.13 - 2026-11-24

- Align with official DSH `0.2.3-alpha.2` host environment; upgrade development dependencies and complete compatibility regression across all supported hosts.
- Improve client command menu lifecycle management, supporting clean state restoration upon plugin uninstallation and reload.
- Enhance interface locale detection to support updated host snapshot access, ensuring accurate localized command titles across all languages.

[简体中文](CHANGELOG.zh-CN.md)

## 1.0.12 - 2026-11-22

- Fix the `/simplify` entry in the `/` command menu showing nothing but the bare `simplify` name, with no icon and no localized title. It now looks like the built-in commands (`Compact`, `Permission`, …): a glyph plus a title in your interface language.
- Other commands are unaffected, and the entry's argument hint and behavior stay the same.

[简体中文](CHANGELOG.zh-CN.md)

## 1.0.11 - 2026-11-19

- Align with official DSH `0.2.2-rc.5` host environment; upgrade development dependencies to `0.2.2-rc.5`.
- Refine supported host version matrix to `>=0.2.2-rc.1 <0.3.0-0`, completing full compatibility regression across all RC hosts.
- Streamline command invocation and client initialization to improve execution smoothness.

[简体中文](CHANGELOG.zh-CN.md)

## 1.0.10 - 2026-11-14

- Align with official DSH `0.2.2-rc.3` release; upgrade development dependencies to `0.2.2-rc.3`.
- Verify compatibility across all `0.2.x` RC hosts (`0.2.0-rc.1` through `0.2.2-rc.3`).
- Update documentation badges and verified build ranges across all localized manuals.

## 1.0.9 - 2026-11-12

- Align with official DSH `0.2.2-rc.2` release; upgrade development dependencies to `0.2.2-rc.2`.
- Verify compatibility across all `0.2.x` RC hosts (`0.2.0-rc.1` through `0.2.2-rc.2`).
- Update documentation badges and verified build ranges across all localized manuals, and simplify header navigation.

[简体中文](CHANGELOG.zh-CN.md)

## 1.0.8 - 2026-11-09

- **Full Support for All 8 Official DeepSeek Harness Languages**: Native integration for Chinese, English, Japanese, Spanish, French, German, Russian, and Portuguese (`zh`, `en`, `ja`, `es`, `fr`, `de`, `ru`, `pt`). The `/simplify` slash command label and description dynamically adapt to the active interface language in the command popup.
- **Complete Multilingual Documentation and Manifest Metadata**: Dedicated localized READMEs with unified language navigation links and native plugin manager descriptions for all 8 official languages.
- **Language-Neutral Command Parameter Hints**: Slash command input hints are now standardized to language-neutral `[--staged] [--ref=<ref>] [--] [<paths>...]`, ensuring a seamless input placeholder experience across all interface languages.

[简体中文](CHANGELOG.zh-CN.md)

## 1.0.7 - 2026-11-04

- Align with official DSH `0.2.2-rc.1` release; upgrade development dependencies to `0.2.2-rc.1`.
- Clean up obsolete alpha versions from the host compatibility matrix; support all `0.2.x` RC hosts (`0.2.0-rc.1` through `0.2.2-rc.1`).
- Update documentation badges and verified build ranges.

[简体中文](CHANGELOG.zh-CN.md)

## 1.0.6 - 2026-11-03

- Extend host compatibility support: verified compatibility across DSH latest prerelease `0.2.2-alpha.3` and all RCs up to `0.2.1-rc.5`, ensuring seamless execution of simplify commands on newer hosts.

## 1.0.5 - 2026-10-27

- Add custom transparent vector SVG plugin icon (`assets/icon.svg`) and configure package manifest.
- Include plugin icon asset in release distribution package whitelist.

## 1.0.4 - 2026-10-24

- Upgrade host admission policy: Declare `engines.dsh: ">=0.2.0-rc.1 <0.3.0-0"` to support the entire DeepSeek Harness `0.2.x` line (including `0.2.0-rc.1` onwards, future alphas, RCs, and stable releases) without requiring routine plugin version bumps.
- Decouple peerDependencies locks: Broaden all `@deepseek-ai/dsh-*` peer dependencies to the `0.2.x` generation range.
- Upgrade build-time development dependencies: Synchronize all `@deepseek-ai/dsh-*` devDependencies to latest `0.2.1-rc.3`.

## 1.0.3 - 2026-10-24

- Fix package-lock.json version sync in release pipeline.

## 1.0.2 - 2026-10-24

- Support DeepSeek Harness `0.2.1-rc.3` while retaining all existing supported versions.

## 1.0.1 - 2026-10-17

- Support DeepSeek Harness `0.2.1-rc.2`. Supported hosts are `0.2.0-rc.1`, `0.2.0-rc.2`, `0.2.1-rc.1`, and `0.2.1-rc.2`.
- Hosts before `0.2.0`, and `0.2.1-alpha.1` through `0.2.1-alpha.5`, are still rejected by the version gate. The plugin stays installed but does not run; saved configuration is kept. If you still use a `0.1.x` host, install plugin `0.1.16` instead of `@latest`.

## 1.0.0 - 2026-10-17

- Plugin version starts at `1.0.0`. Supported hosts are DeepSeek Harness `0.2.0-rc.1`, `0.2.0-rc.2`, and `0.2.1-rc.1`.
- Hosts before `0.2.0`, and intermediate `0.2.1-alpha.1` through `0.2.1-alpha.5`, are rejected by the version gate. The plugin stays installed but does not run; saved configuration is kept. If you still use a `0.1.x` host, install plugin `0.1.16` instead of `@latest`.
- Slash-menu icon uses the host export `IconEnhanceOutlineRegular`. `IconEnhanceOutline16` is not present from `0.2.0-rc.1` onward.

## 0.1.16 - 2026-10-15

- Support DSH `0.2.1-alpha.3` while retaining all existing supported versions; pin development `@deepseek-ai/dsh*` dependencies to host `0.2.1-alpha.3` and Cordis to `4.0.5-alpha.2`.
- No production plugin API breaks for this release (peer / documentation / development dependency alignment only).

## 0.1.15 - 2026-10-12

- Support DSH `0.2.1-alpha.2` while retaining all existing supported versions.

## 0.1.14 - 2026-10-06

- The installed-plugin list shows “Simplify” and a localized description instead of the package name. Titles and descriptions come from `meta.title` and `meta.description` in `locale/zh.json` and `locale/en.json`.
- Installing from GitHub now includes the compiled runtime, so no manual build is required.

## 0.1.13 - 2026-09-30

- Slash-menu title and description follow the host language instead of the Chinese registry string. The syntax hint is unchanged.

## 0.1.12 - 2026-09-30

- Support DSH `0.2.0-rc.2` while retaining `0.2.0-rc.1`, `0.1.7-rc.2`, `0.1.7-rc.1`, `0.1.5-rc.3`, `0.1.5-rc.2`, `0.1.5-rc.1`, and `0.1.2-rc.1`.
- The declared host range includes `0.1.5-rc.3` and no longer lists `0.1.0-rc.8` or `0.1.1-rc.2`.

## 0.1.11 - 2026-09-28

- Support DSH `0.2.0-rc.1` while retaining compatibility with `0.1.7-rc.2`, `0.1.7-rc.1`, `0.1.0-rc.8`, `0.1.1-rc.2`, `0.1.2-rc.1`, `0.1.5-rc.1`, and `0.1.5-rc.2`.

## 0.1.10 - 2026-09-25

- Support DSH `0.1.7-rc.2` while retaining compatibility with `0.1.7-rc.1`, `0.1.0-rc.8`, `0.1.1-rc.2`, `0.1.2-rc.1`, `0.1.5-rc.1`, and `0.1.5-rc.2`.

## 0.1.9 - 2026-09-24

- Support DSH `0.1.7-rc.1` while retaining compatibility with `0.1.0-rc.8`, `0.1.1-rc.2`, `0.1.2-rc.1`, `0.1.5-rc.1`, and `0.1.5-rc.2`.
- Drop alpha hosts from the compatibility list.

## 0.1.8 - 2026-09-22

- Support DSH `0.1.7-alpha.1` while retaining compatibility with `0.1.0-rc.8`, `0.1.1-rc.2`, `0.1.2-rc.1`, `0.1.5-rc.1`, `0.1.5-rc.2`, `0.1.6-alpha.1`, and `0.1.6-alpha.2`.
- Queue simplification with a producer-owned message source so DSH 0.1.7 accepts it, and keep that same source on earlier hosts.
- Use whichever Enhance icon the installed host exports, including the icon renamed in 0.1.7.

## 0.1.7 - 2026-09-18

- Show the official Enhance icon and a Simplify/简化 title on the `/simplify` slash-menu row, matching commands such as BTW and review.
- Use a bilingual package description so the plugin manager matches the GitHub About text.

## 0.1.6 - 2026-09-18

- Support DSH `0.1.6-alpha.2` while retaining compatibility with `0.1.0-rc.8`, `0.1.1-rc.2`, `0.1.2-rc.1`, `0.1.5-rc.1`, `0.1.5-rc.2`, and `0.1.6-alpha.1`.

## 0.1.5 - 2026-09-16

- Support DSH `0.1.6-alpha.1` while retaining compatibility with `0.1.0-rc.8`, `0.1.1-rc.2`, `0.1.2-rc.1`, `0.1.5-rc.1`, and `0.1.5-rc.2`.

## 0.1.4 - 2026-09-11

- Support DSH `0.1.5-rc.2` while retaining compatibility with `0.1.0-rc.8`, `0.1.1-rc.2`, `0.1.2-rc.1`, and `0.1.5-rc.1`.

## 0.1.3 - 2026-09-10

- Support DSH `0.1.5-rc.1`, with compatibility for `0.1.0-rc.8`, `0.1.1-rc.2`, and `0.1.2-rc.1`.

## 0.1.2 - 2026-09-06

- Fix inherited Git environment settings selecting the wrong repository or staging area, including in linked worktrees.
- Stop collecting excessively fragmented changes or oversized review lists early and ask for a narrower scope.
- Clarify that new files before the initial commit are eligible for whole-file simplification.

### Known Issues

- When there are no eligible code lines to simplify, the Agent does not start. Some host interfaces may not display the result, making the command appear unresponsive.

## 0.1.1 - 2026-09-06

- Update the documentation in the package to focus on features, usage scope, and known issues. Code simplification behavior is unchanged from `0.1.0`.

### Known Issues

- When there are no eligible code lines to simplify, the Agent does not start. Some host interfaces may not display the result, making the command appear unresponsive.

## 0.1.0 - 2026-09-06

- Add `/simplify` to ask the current Agent to simplify code and improve readability while preserving existing behavior.
- Support current changes, staged changes only, changes relative to a specified commit, and selected files or directories.
- Support untracked new files and file paths containing Chinese characters or spaces.
- In default mode, review the most recent commit when there are no current changes.
- Stop the task if Git fails, times out, returns incomplete output, or files change during collection. Retry with a smaller scope or after editing has finished.
- In staged-only mode, ask you to resolve any unstaged changes in the selected files before proceeding.

### Known Issues

- When there are no eligible code lines to simplify, the Agent does not start. Some host interfaces may not display the result, making the command appear unresponsive.
