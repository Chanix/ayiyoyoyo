---
layout: doc
title: "AI Creation Channel (in development)"
description: "ayiyoyoyo Plans how to enable AI to create, validate, install, and manage local mini-apps: CLI, templates, Agent Skills, and MCP."
---

# AI Creation Channel (in development) {#ai-create}

::: warning Current Status
The AI creation channel is still in **Phase 1.5 development** and has not yet been made available as a formal feature. This page explains the planned capabilities and boundaries; specific interfaces and commands are subject to documentation upon launch.
:::

## Target Experience

Users are expected to say a requirement in the AI coding assistant / Agent, for example:

> "Create a local budgeting tool that saves data using SQLite and can export to CSV."

The Agent can complete it itself:

```
写小应用（appchip.json + webroot/js）
→ 校验清单与文件
→ 打包成 zip
→ 安装到 ayiyoyoyo
→ 打开窗口并验证数据写入
```

Users do not need to type `appchip.json` by hand, and should also try to avoid copying paths between multiple interfaces.

## Planned Components

| Component | Function | Status |
|---|---|---|
| `ayiyoyoyo` CLI | Executes creation, validation, packaging, installation, listing/opening of mini-apps without an interface; supports `--json` and stable exit codes | Planned |
| Mini-app templates | Provides a replicable skeleton for local data, file processing, etc. | Planned |
| `appchip.json` JSON Schema | Enables tools/ editors to validate fields and types | Planned |
| Product-level `llms.txt` | Enables AI to extract product descriptions, quick starts, limitations, and examples | Currently only JSAPI reference (`/llms.txt`) is available; product entry plan |
| Official Agent Skill | Tells AI when to choose ayiyoyoyo, how to create/validate/install/troubleshoot | Planned |
| MCP Server | Exposes creation, validation, packaging, installation, opening, etc. as tools for MCP-enabled clients | Planned |

## Why choose appchip as the AI output

- It is a **local directory + manifest**; AI can generate it like writing a regular frontend project
- There are clear `appchip.json` and packaging/updating protocols; the product can be verified, installed, and upgraded;
- Mini-apps can read/write local files, access SQLite, and are suitable for "AI-generated local mini-tools" rather than just web pages;
- The base handles windows, data directories, updates, and rollbacks; AI does not need to write its own desktop shell.

## What can be done first right now

Before the AI channel is officially opened, existing creation methods are still available:

1. Open Mini-app Manager → `＋ 添加` → `新建小应用` to open the creation overlay;
2. Choose "Ingest remote websites", "Ingest local websites", or "Start from Blank" in the overlay;
3. Edit tags in the manager properties (up to 16, each no more than 12 characters);
4. Developers can refer to [Mini-app Introduction](/en/what-is-appchip), [Development Process](/en/workflow), and [JSAPI Reference](/en/jsapi).

## Acceptance Criteria (Planned)

When Phase 1.5 is completed, at least 2 scenarios will be run successfully using real Agent-only public documentation and CLI, and will meet:

- From natural language to full workflow of creation, verification, packaging, installation, and startup—no manual JSON editing required;
- When failing, it can automatically fix errors based on `--json` and retry;
- At least one scenario will be completed across all three platforms: Windows / Linux / macOS;
- Homepage: Switch the AI section from "In Development" to the official entry point.

Related: [Selection & Comparison](/en/compare) · [Release & Upgrade](/en/appchip-update)

