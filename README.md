# XHS to Obsidian — Back Up Your Xiaohongshu Notes into a Personal Knowledge Base

**小红书笔记备份到 Obsidian 知识库完整教程**

> Back up all your Xiaohongshu (RED) notes into Obsidian, build your personal knowledge base, and use Claude AI to analyze your writing style.
>
> 将你的所有小红书笔记备份到 Obsidian，构建个人知识库，并用 Claude AI 分析你的写作风格。

---

## What You'll Get / 你将得到什么

- ✅ All your XHS notes exported as Markdown files in Obsidian
- ✅ Full text, images, publish date, view/like/comment stats preserved
- ✅ A reusable style template generated from your own content
- ✅ A fully automated pipeline — no manual copy-paste

---

## Prerequisites / 前置条件

| Tool | Purpose | Link |
|------|---------|------|
| [Obsidian](https://obsidian.md) | Note-taking app (your knowledge base) | Free |
| [Node.js](https://nodejs.org) v18+ | Run automation scripts | Free |
| [Google Chrome](https://www.google.com/chrome/) | Browser for scraping | Free |
| [Claude](https://claude.ai) | AI for style analysis | Free tier available |

---

## Table of Contents / 目录

1. [Step 1 — Set Up Obsidian + Claude](docs/step1-obsidian-claude.md)
2. [Step 2 — Install Node.js Environment](docs/step2-environment.md)
3. [Step 3 — Back Up XHS Notes to Obsidian](docs/step3-backup.md)
4. [Step 4 — Analyze Your Style with Claude](docs/step4-style.md)

---

## Quick Start / 快速开始

```bash
# 1. Clone this repo
git clone https://github.com/elvinzou/xhs-to-obsidian.git
cd xhs-to-obsidian

# 2. Install dependencies
npm install

# 3. Run the scraper
node scripts/scrape.js
```

---

## File Structure / 文件结构

```
xhs-to-obsidian/
├── README.md
├── package.json
├── scripts/
│   ├── scrape.js          # Main scraper (Puppeteer)
│   └── import.js          # Convert JSON → Obsidian Markdown
├── docs/
│   ├── step1-obsidian-claude.md
│   ├── step2-environment.md
│   ├── step3-backup.md
│   └── step4-style.md
└── templates/
    └── style-prompt.md    # Claude style analysis prompt template
```

---

## License / 许可证

MIT — feel free to use, modify, and share.
