const fs = require('fs');
const path = require('path');

// ===== CONFIG — edit these paths =====
const NOTES_FILE    = './notes.json';           // Downloaded from XHS Creator Center
const CONTENTS_FILE = './contents.json';        // Output from scrape.js
const OUTPUT_DIR    = './vault/小红书笔记';      // Your Obsidian vault folder
// =====================================

function sanitizeFilename(name) {
  return name
    .replace(/[\\/:*?"<>|]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80);
}

function getStatus(tab_status) {
  const map = { 0: '审核中', 1: '已发布', 2: '未通过', 3: '定时发布' };
  return map[tab_status] || '未知';
}

function main() {
  const notes = JSON.parse(fs.readFileSync(NOTES_FILE, 'utf-8'));
  const contents = fs.existsSync(CONTENTS_FILE)
    ? JSON.parse(fs.readFileSync(CONTENTS_FILE, 'utf-8'))
    : {};

  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  let created = 0;

  notes.forEach((note, index) => {
    const title = note.display_title || `Untitled_${note.id}`;
    const filename = sanitizeFilename(title) + '.md';
    const noteUrl = `https://www.xiaohongshu.com/explore/${note.id}`;
    const detail = contents[note.id];
    const bodyText = detail?.content || '> Content not yet scraped. Click the original link to view.';

    const images = (note.images_list || [])
      .map(img => `![](${img.url})`)
      .join('\n');

    const frontmatter = [
      '---',
      `title: "${title.replace(/"/g, '\\"')}"`,
      `date: "${note.time}"`,
      `source: 小红书`,
      `url: "${noteUrl}"`,
      `status: "${getStatus(note.tab_status)}"`,
      `views: ${note.view_count || 0}`,
      `likes: ${note.likes || 0}`,
      `comments: ${note.comments_count || 0}`,
      `collected: ${note.collected_count || 0}`,
      `shared: ${note.shared_count || 0}`,
      `type: ${note.type || 'normal'}`,
      `tags: [小红书, 数码]`,
      '---',
    ].join('\n');

    const body = [
      `# ${title}`,
      '',
      `> [!info] Original Post`,
      `> [View on Xiaohongshu](${noteUrl})`,
      '',
      images ? '## Images\n\n' + images + '\n' : '',
      '## Content',
      '',
      bodyText,
      '',
      '## Stats',
      '',
      `| Metric | Value |`,
      `|--------|-------|`,
      `| Views | ${note.view_count || 0} |`,
      `| Likes | ${note.likes || 0} |`,
      `| Comments | ${note.comments_count || 0} |`,
      `| Collected | ${note.collected_count || 0} |`,
      `| Shared | ${note.shared_count || 0} |`,
    ].join('\n');

    let filepath = path.join(OUTPUT_DIR, filename);
    if (fs.existsSync(filepath)) {
      filepath = path.join(OUTPUT_DIR, `${sanitizeFilename(title)}_${note.id.slice(-6)}.md`);
    }

    fs.writeFileSync(filepath, frontmatter + '\n\n' + body, 'utf-8');
    created++;

    if ((index + 1) % 50 === 0) {
      console.log(`Progress: ${index + 1}/${notes.length}`);
    }
  });

  console.log(`\n✅ Done! Created ${created} notes in ${OUTPUT_DIR}`);
}

main();
