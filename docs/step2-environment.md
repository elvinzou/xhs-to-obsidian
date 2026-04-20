# Step 2 — Environment Setup / 环境配置

## 2.1 Install Node.js / 安装 Node.js

Download Node.js v18 or higher from [nodejs.org](https://nodejs.org).

从 [nodejs.org](https://nodejs.org) 下载 Node.js v18 或更高版本。

Verify installation / 验证安装：

```bash
node -v   # Should show v18.x.x or higher
npm -v    # Should show 9.x.x or higher
```

---

## 2.2 Install Project Dependencies / 安装项目依赖

```bash
# Clone the repo
git clone https://github.com/elvinzou/xhs-to-obsidian.git
cd xhs-to-obsidian

# Install dependencies (this will also download Chromium, ~170MB)
npm install
```

> ⚠️ The first install may take 10–60 minutes depending on your network speed,
> because Puppeteer downloads a bundled Chromium browser.
>
> ⚠️ 首次安装可能需要 10–60 分钟，因为 Puppeteer 会下载内置的 Chromium 浏览器（约170MB）。

**If download is too slow / 如果下载太慢：**

Use your existing Chrome instead of downloading Chromium:

使用本机已安装的 Chrome，跳过 Chromium 下载：

```bash
# Windows
npm install puppeteer-core

# Then set executablePath in scrape.js:
# Windows: 'C:/Program Files/Google/Chrome/Application/chrome.exe'
# Mac:     '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
```

---

## 2.3 Configure Paths / 配置路径

Edit `scripts/scrape.js` and `scripts/import.js`, update these lines:

编辑 `scripts/scrape.js` 和 `scripts/import.js`，修改以下配置：

```js
// scripts/scrape.js
const NOTES_FILE = '/path/to/your/notes.json';       // XHS notes list JSON
const OUTPUT_FILE = '/path/to/your/contents.json';   // Scraped content output
const CHROME_PATH = '/path/to/chrome';               // Your Chrome executable

// scripts/import.js
const NOTES_FILE  = '/path/to/your/notes.json';
const OUTPUT_DIR  = '/path/to/your/vault/小红书笔记'; // Your Obsidian vault folder
```

**Path examples by OS / 各系统路径示例：**

| OS | Chrome Path |
|----|------------|
| Windows | `C:/Program Files/Google/Chrome/Application/chrome.exe` |
| macOS | `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome` |
| Linux | `/usr/bin/google-chrome` |

---

## 2.4 Verify Setup / 验证配置

```bash
node -e "const p = require('puppeteer'); console.log('Puppeteer OK:', p.executablePath?.() || 'using system Chrome')"
```

---

[← Step 1](step1-obsidian-claude.md) | [Next: Step 3 →](step3-backup.md)
