# CVA6 DCLS

> CVA6 双核锁步模块的项目入口；已检查的公开版本没有 RTL 或验证结果。

数据核对日期: 2026-12-10

## Public summary

CVA6-DCLS is the repository for a proposed dual-core lockstep module for CVA6. In a lockstep design, two cores execute the same work so that differences can reveal faults. As of 10 December 2026, the public default branch identifies that goal but contains no module RTL, integration guide, or verification results. For a separate CVA6 subsystem with documented lockstep and split modes, see CVA6-Safe.

## 中文介绍

CVA6-DCLS 面向 CVA6 双核锁步：两个核心执行相同的任务，通过比较结果发现可能的故障。截至 2026 年 12 月 10 日，公开默认分支说明了这个目标，但未提供模块 RTL、集成指南或验证结果。若要评估已有文档的锁步与独立运行模式，可参考另一个项目 CVA6-Safe。

## Key facts

- Confirmed scope: dual-core lockstep module/platform for the CVA6 processor core
- Documentation state: public project documentation is still marked under construction
- Evidence limit: the inspected repository does not document detailed architecture, safety mechanisms, configuration options, or verification results
- Evaluation boundary: the public material does not establish fault coverage, certification, or readiness for integration

## 中文核心事实

- 已确认范围：面向 CVA6 处理器核心的双核锁步模块/平台
- 文档状态：公开项目文档仍标为建设中
- 证据边界：核查版本的仓库没有给出详细架构、安全机制、配置选项或验证结果
- 评估边界：现有公开资料不足以判断故障覆盖率、认证情况或能否直接集成

## Further resources

- [CVA6 repository](https://github.com/openhwgroup/cva6) — processor core named by the project
- [CVA6-Safe](https://github.com/openhwgroup/cva6-safe) — related repository with publicly documented lockstep and split-mode behavior
- [CVA6 User Manual](https://docs.openhwgroup.org/projects/cva6-user-manual/) — official documentation for the underlying processor core

## 项目概述

默认分支核查版本仅含 README、贡献说明、许可证及 .gitignore。与 CVA6-Safe 的关系是主题相关，不据此推断共用实现。

## 事实核查要点

- 公开文档只有一句话，站内描述必须保持克制，不得推断具体架构细节。
- 状态标为 experimental：仅表达工程资料尚不足；不据此判断开发是否仍在进行或已经停止。

## 主要来源

- https://github.com/openhwfoundation/cva6-dcls/tree/fe0f087c0a27e0e0b80c9bca0efea1bc55d84be8
- https://github.com/openhwgroup/cva6-dcls
- https://github.com/openhwgroup/cva6-safe
- https://github.com/openhwgroup/cva6
