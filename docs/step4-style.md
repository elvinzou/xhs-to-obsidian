# Step 4 — Analyze Your Style with Claude / 用 Claude 分析你的写作风格

## Overview / 概览

Once your notes are in Obsidian, use Claude to analyze your writing patterns and generate a reusable style template for future content.

笔记导入 Obsidian 后，用 Claude 分析你的写作规律，生成可复用的风格模板。

---

## 4.1 Style Analysis Prompt / 风格分析提示词

Use this prompt in Claude (paste your notes content after it):

在 Claude 中使用以下提示词（在后面粘贴你的笔记内容）：

```
You are a content style analyst. I will give you a collection of my Xiaohongshu (RED) posts.

Please analyze and output:

1. **Opening patterns** — How do I typically start a post? (question, statement, emoji, hook)
2. **Structure** — How do I organize information? (lists, paragraphs, sections)
3. **Tone** — What's the overall voice? (casual, professional, enthusiastic, informative)
4. **Vocabulary** — Recurring words, phrases, or expressions I use
5. **Emoji usage** — How and where I use emojis
6. **Hashtag style** — How many, what type, where placed
7. **Length** — Typical post length and density
8. **Unique traits** — Anything distinctive about my style

Then generate a reusable writing template based on my style.

---

你是一位内容风格分析师。我将给你一批我的小红书笔记。

请分析并输出：

1. **开头模式** — 我通常如何开头？（提问、陈述、emoji、钩子）
2. **结构** — 我如何组织信息？（列表、段落、分节）
3. **语气** — 整体风格是什么？（随意、专业、热情、信息性）
4. **词汇** — 我常用的词语、短语或表达
5. **Emoji 使用** — 我如何以及在哪里使用 emoji
6. **话题标签风格** — 数量、类型、位置
7. **长度** — 典型的笔记长度和信息密度
8. **独特特征** — 我风格中有什么独特之处

然后根据我的风格生成一个可复用的写作模板。

---

Here are my notes:
[PASTE YOUR NOTES HERE / 在此粘贴你的笔记]
```

---

## 4.2 Content Generation Template / 内容生成模板

After getting your style analysis, use this template to generate new posts:

获得风格分析后，使用此模板生成新内容：

```
Based on my writing style analysis below, write a Xiaohongshu post about: [TOPIC]

My style profile:
- Opening: [your opening pattern]
- Structure: [your structure pattern]
- Tone: [your tone]
- Emoji usage: [your emoji style]
- Length: [your typical length]
- Hashtags: [your hashtag style]

Requirements:
- Match my voice exactly, not generic influencer writing
- Use my typical emoji placement
- End with hashtags in my style
- Keep it authentic to how I actually write

Topic: [YOUR TOPIC HERE]

---

根据以下我的写作风格分析，写一篇关于：[主题] 的小红书笔记

我的风格档案：
- 开头方式：[你的开头模式]
- 结构：[你的结构模式]
- 语气：[你的语气]
- Emoji 使用：[你的 emoji 风格]
- 长度：[你的典型长度]
- 话题标签：[你的标签风格]

要求：
- 完全匹配我的语气，不要写成通用博主风格
- 使用我典型的 emoji 位置
- 以我的风格结尾加话题标签
- 保持真实，就像我真正写的那样

主题：[你的主题]
```

---

## 4.3 Using Claude Code with Your Vault / 用 Claude Code 直接分析 Vault

If you use Claude Code, it can read your vault files directly:

如果你使用 Claude Code，它可以直接读取你的 vault 文件：

```bash
cd /path/to/your/vault
claude
```

Then ask / 然后直接问：

```
Read all the notes in my 小红书笔记 folder and analyze my writing style.
Give me a style profile and a reusable template.

读取我小红书笔记文件夹里的所有笔记，分析我的写作风格。
给我一个风格档案和可复用的写作模板。
```

---

## 4.4 Build a Style Reference Note / 建立风格参考笔记

Create a note in your vault called `My Writing Style.md` and paste your style profile there. Reference it whenever you create new content.

在你的 vault 中创建一个名为 `My Writing Style.md` 的笔记，粘贴你的风格档案。每次创作新内容时参考它。

```markdown
---
title: My Writing Style
tags: [reference, style]
---

# My XHS Writing Style

## Opening Patterns
...

## Structure
...

## Tone
...

## Template
...
```

---

[← Step 3](step3-backup.md) | [Back to README](../README.md)
