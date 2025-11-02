# Extension Auto-Reload Setup

## Method 1: Using web-ext (Recommended)

Already configured! Just run:

```bash
npm run dev
```

**Pros:**
- Automatic reload on file changes
- No additional extension needed
- Works in a separate Chrome profile

**Cons:**
- Opens a new Chrome window
- Some warnings for Chrome compatibility (designed for Firefox)

---

## Method 2: Extensions Reloader (Simpler)

If you prefer your regular Chrome window:

1. **Install Extension Reloader**:
   - Visit: https://chrome.google.com/webstore/detail/extensions-reloader/fimgfedafeadlieiabdeeaodndnlbhid
   - Click "Add to Chrome"

2. **Load your extension** (one-time):
   - Go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select this folder

3. **Development workflow**:
   - Edit your code and save
   - Click the Extensions Reloader icon in toolbar
   - Your extension reloads instantly!

**Pros:**
- Use your regular Chrome with all your data
- One-click reload
- Very fast

**Cons:**
- Manual click needed after each change
- Need to install extra extension

---

## Method 3: Keyboard Shortcut Reload

Set up a keyboard shortcut for even faster reloading:

1. Go to `chrome://extensions/shortcuts`
2. Find "Extensions Reloader"
3. Set a shortcut (e.g., `Ctrl+Shift+R`)
4. Now just press your shortcut after saving!

---

## Comparison

| Method | Speed | Effort | Best For |
|--------|-------|--------|----------|
| web-ext | ★★★★★ | Low | New devs, Firefox too |
| Extensions Reloader | ★★★★☆ | Very Low | Regular Chrome workflow |
| Manual Reload | ★☆☆☆☆ | High | Not recommended |

---

## My Recommendation

**For rapid development**: Use **web-ext** (`npm run dev`)
- Set it and forget it
- Perfect for making lots of changes
- Ideal for learning/experimenting

**For occasional changes**: Use **Extensions Reloader**
- Keep your regular Chrome setup
- One click to reload
- Great if you're also browsing/testing

---

## Troubleshooting web-ext

**Port already in use:**
```bash
# Kill the process using the port
taskkill /F /IM chrome.exe
npm run dev
```

**Chrome not found:**
```bash
# Specify Chrome path manually
web-ext run --source-dir=. --target=chromium --chromium-binary="C:\Program Files\Google\Chrome\Application\chrome.exe"
```

**Want to use Firefox instead:**
```bash
npm run dev -- --target=firefox-desktop
```
