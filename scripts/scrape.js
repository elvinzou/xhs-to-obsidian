const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

// ===== CONFIG — edit these paths =====
const NOTES_FILE  = './notes.json';           // Downloaded from XHS Creator Center
const OUTPUT_FILE = './contents.json';        // Scraped content output
const CHROME_PATH = process.platform === 'win32'
  ? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
  : process.platform === 'darwin'
    ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
    : '/usr/bin/google-chrome';
// =====================================

async function main() {
  const notes = JSON.parse(fs.readFileSync(NOTES_FILE, 'utf-8'));
  console.log(`Total notes: ${notes.length}`);

  let contents = {};
  if (fs.existsSync(OUTPUT_FILE)) {
    contents = JSON.parse(fs.readFileSync(OUTPUT_FILE, 'utf-8'));
    console.log(`Already have ${Object.keys(contents).length} notes, continuing...`);
  }

  const browser = await puppeteer.launch({
    headless: false,
    executablePath: CHROME_PATH,
    args: ['--no-sandbox'],
    defaultViewport: null,
  });

  const page = await browser.newPage();

  // Auto-accept all dialogs (e.g. "Leave site?" prompts)
  page.on('dialog', async dialog => { await dialog.accept(); });

  console.log('\nOpening XHS Creator Center...');
  await page.goto('https://creator.xiaohongshu.com/new/note-manager', {
    waitUntil: 'networkidle2',
    timeout: 60000,
  });

  console.log('Please log in to XHS in the browser window.');
  console.log('Press Enter here when you are logged in...');
  await new Promise(r => process.stdin.once('data', r));

  console.log('\nStarting scrape...\n');

  let saved = 0;
  let failed = 0;

  for (let i = 0; i < notes.length; i++) {
    const note = notes[i];
    const id = note.id;
    const title = note.display_title || 'Untitled';

    if (contents[id] && contents[id].content) {
      console.log(`Skip [${i+1}/${notes.length}] ${title.slice(0, 30)}`);
      continue;
    }

    try {
      await page.goto(
        `https://creator.xiaohongshu.com/publish/update?id=${id}&noteType=normal`,
        { waitUntil: 'domcontentloaded', timeout: 60000 }
      );

      await new Promise(r => setTimeout(r, 5000));

      const content = await page.evaluate(() => {
        const editors = document.querySelectorAll('[contenteditable="true"]');
        let text = '';
        editors.forEach(el => {
          const t = el.innerText.trim();
          if (t.length > text.length) text = t;
        });
        return text;
      });

      if (content) {
        contents[id] = { title, content };
        saved++;
        console.log(`✅ [${i+1}/${notes.length}] ${title.slice(0, 30)} (${content.length} chars)`);
      } else {
        contents[id] = { title, content: '' };
        failed++;
        console.log(`⚠️  [${i+1}/${notes.length}] ${title.slice(0, 30)} — empty`);
      }

      if ((saved + failed) % 10 === 0) {
        fs.writeFileSync(OUTPUT_FILE, JSON.stringify(contents, null, 2), 'utf-8');
        console.log('💾 Progress saved');
      }

      // Random delay 3–5s to mimic human behavior
      const delay = 3000 + Math.random() * 2000;
      await new Promise(r => setTimeout(r, delay));

    } catch (e) {
      console.log(`❌ [${i+1}/${notes.length}] ${title.slice(0, 30)} — ${e.message}`);
      failed++;
    }
  }

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(contents, null, 2), 'utf-8');
  console.log(`\n✅ Done! Saved: ${saved}, Failed: ${failed}`);
  console.log(`Output: ${OUTPUT_FILE}`);

  await browser.close();
}

main().catch(console.error);
