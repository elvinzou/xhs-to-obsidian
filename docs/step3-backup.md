# Step 3 — Back Up XHS Notes to Obsidian / 备份小红书笔记到 Obsidian

## Overview / 流程概览

```
XHS Creator Center  →  notes.json  →  contents.json  →  Obsidian Vault
  (Browser scrape)     (note list)    (full content)    (Markdown files)
```

---

## 3.1 Get Your Notes List / 获取笔记列表

### Open XHS Creator Center / 打开小红书创作中心

1. Open Chrome and go to `https://creator.xiaohongshu.com/new/note-manager`
2. Log in to your account / 登录你的账号
3. Open DevTools with `F12` → click the **Console** tab

### Intercept the API / 拦截 API 数据

Paste this script into the Console and press Enter:

将以下脚本粘贴到控制台并回车：

```javascript
window._allNotes = [];

const originalOpen = XMLHttpRequest.prototype.open;
const originalSend = XMLHttpRequest.prototype.send;

XMLHttpRequest.prototype.open = function(method, url) {
  this._url = url;
  return originalOpen.apply(this, arguments);
};

XMLHttpRequest.prototype.send = function() {
  this.addEventListener('load', function() {
    if (this._url && this._url.includes('posted?tab=0')) {
      try {
        const data = JSON.parse(this.responseText);
        const notes = data?.data?.notes || data?.data?.list || data?.data?.items || [];
        if (notes.length > 0) {
          window._allNotes.push(...notes);
          console.log(`Captured ${notes.length} notes, total: ${window._allNotes.length}`);
        }
      } catch(e) {}
    }
  });
  return originalSend.apply(this, arguments);
};

console.log('✅ Interceptor ready. Scroll down to load all notes.');
```

### Scroll to Load All Notes / 滚动加载所有笔记

Slowly scroll down the page until no new notes load. The console will show the running count.

慢慢向下滚动页面，直到没有新笔记加载为止，控制台会实时显示数量。

### Download the Notes List / 下载笔记列表

```javascript
const blob = new Blob([JSON.stringify(window._allNotes, null, 2)], {type: 'application/json'});
const a = document.createElement('a');
a.href = URL.createObjectURL(blob);
a.download = 'notes.json';
a.click();
```

This downloads `notes.json` to your Downloads folder.

这会将 `notes.json` 下载到你的下载文件夹。

---

## 3.2 Import Notes to Obsidian / 导入笔记到 Obsidian

Run the import script to create Markdown files in your vault:

运行导入脚本，在 vault 中创建 Markdown 文件：

```bash
node scripts/import.js
```

This creates one `.md` file per note with frontmatter metadata.

每条笔记生成一个 `.md` 文件，包含 YAML frontmatter 元数据。

---

## 3.3 Scrape Full Content / 抓取完整正文

The notes list only contains titles and stats. Run the scraper to get full text:

笔记列表只包含标题和数据，运行爬虫获取完整正文：

```bash
node scripts/scrape.js
```

**What happens / 运行过程：**

1. A Chrome window opens automatically / 自动打开 Chrome 窗口
2. Log in to XHS Creator Center / 登录小红书创作中心
3. Press Enter in the terminal to start / 在终端按回车开始
4. The script visits each note's edit page and extracts the content / 脚本自动访问每篇笔记的编辑页并提取正文
5. Progress is saved every 10 notes — safe to interrupt and resume / 每10条保存一次进度，可以随时中断续跑

**Expected time / 预计时间：**

| Notes | Time (3-5s interval) |
|-------|---------------------|
| 100   | ~8 min |
| 422   | ~35 min |

> 💡 The script uses a random 3–5 second delay between requests to mimic human behavior and reduce the risk of rate limiting.
>
> 💡 脚本在每次请求之间随机等待 3–5 秒，模拟人工操作，降低被限流的风险。

---

## 3.4 Resume After Interruption / 中断后续跑

If the script stops, just run it again — it automatically skips already-scraped notes:

如果脚本中断，直接重新运行，它会自动跳过已抓取的笔记：

```bash
node scripts/scrape.js
# Output: "Already have X notes, continuing from where we left off"
```

---

## 3.5 Result / 最终结果

After completion, your Obsidian vault will contain:

完成后，你的 Obsidian vault 将包含：

- 📁 One Markdown file per XHS note / 每篇小红书笔记对应一个 Markdown 文件
- 📊 Full metadata in YAML frontmatter / YAML frontmatter 中的完整元数据
- 📝 Full note content / 完整正文内容
- 🔗 Link back to original XHS post / 原文链接

---

[← Step 2](step2-environment.md) | [Next: Step 4 →](step4-style.md)
