# Step 1 — Obsidian + Claude Setup / Obsidian + Claude 配置

## 1.1 Install Obsidian / 安装 Obsidian

Download and install Obsidian from [obsidian.md](https://obsidian.md).

从 [obsidian.md](https://obsidian.md) 下载并安装 Obsidian。

**Create a new vault / 创建新 Vault：**

1. Open Obsidian → "Create new vault"
2. Choose a folder on your computer (e.g. `D:/my-vault`)
3. Give it a name (e.g. `MyKnowledgeBase`)

> 💡 Your vault is just a folder of Markdown files. Everything stays on your computer.
>
> 💡 Vault 就是一个普通文件夹，所有内容都保存在你的电脑本地。

---

## 1.2 Recommended Obsidian Plugins / 推荐插件

Install these from Settings → Community Plugins:

| Plugin | Purpose |
|--------|---------|
| **Dataview** | Query your notes like a database |
| **Templater** | Auto-fill note templates |
| **Tag Wrangler** | Manage tags across all notes |

---

## 1.3 Set Up Claude / 配置 Claude

This project uses Claude as the AI assistant for style analysis.

本项目使用 Claude 作为 AI 助手进行风格分析。

**Option A — Claude.ai (Browser) / 浏览器版**

1. Go to [claude.ai](https://claude.ai) and create a free account
2. Use the prompts in [Step 4](step4-style.md) directly in the chat

**Option B — Claude Code (Recommended) / Claude Code（推荐）**

Claude Code is Anthropic's official CLI that runs inside your project folder, giving it direct access to your vault files.

Claude Code 是 Anthropic 官方 CLI，可以直接访问你的 vault 文件。

```bash
# Install Claude Code
npm install -g @anthropic-ai/claude-code

# Run inside your vault folder
cd /path/to/your/vault
claude
```

> 💡 With Claude Code, you can ask things like:
> "Analyze all notes in my 小红书笔记 folder and summarize my writing style."
>
> 💡 使用 Claude Code，你可以直接问：
> "分析我小红书笔记文件夹里的所有笔记，总结我的写作风格。"

---

## 1.4 Folder Structure for XHS Notes / 小红书笔记文件夹结构

After running the scripts, your vault will look like this:

运行脚本后，你的 vault 结构如下：

```
MyKnowledgeBase/
└── 小红书笔记/
    ├── (样例)苹果发布 iOS 26.md
    ├── (样例)AirPods 固件更新.md
    ├── (样例)iPhone 17e 配置价格.md
    └── ...（400+ notes）
```

Each note contains / 每篇笔记包含：(样例)

```markdown
---
title: "苹果发布 iOS 26"
date: "2026-04-01 09:00"
source: 小红书
url: "https://www.xiaohongshu.com/explore/xxxxxx"
status: "已发布"
views: 10000
likes: 500
comments: 32
tags: [小红书, 数码]
---

# 苹果发布 iOS 26

> [!info] 原文链接
> [在小红书查看](https://www.xiaohongshu.com/explore/xxxxxx)

## 正文

（完整正文内容）

## 数据

| 指标 | 数值 |
|------|------|
| 浏览 | 10000 |
| 点赞 | 500 |
```

---

[← Back to README](../README.md) | [Next: Step 2 →](step2-environment.md)
