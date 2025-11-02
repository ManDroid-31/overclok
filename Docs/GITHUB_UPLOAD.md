# 📦 GitHub Upload Guide

This guide tells you exactly which files to upload to GitHub for the Overclok Chrome Extension.

## ✅ Files to Upload

### **Core Extension Files** (Required)
These are essential for the extension to work:

```
✅ manifest.json          # Extension configuration
✅ background.js          # Service worker
✅ content.js             # Content script (autofill logic)
✅ popup/
   ✅ popup.html          # Popup UI
   ✅ popup.js            # Popup logic
   ✅ popup.css           # Popup styles
✅ icons/                 # Extension icons folder
   ⚠️ (Add your own 16x16, 48x48, 128x128 PNG files)
```

### **Documentation Files** (Recommended)
```
✅ README.md              # Main documentation (updated)
✅ LICENSE                # Choose: MIT, ISC, Apache 2.0, etc.
✅ .gitignore             # Exclude node_modules and build files
```

### **Development Files** (Optional but Helpful)
```
✅ package.json           # NPM dependencies
✅ jsconfig.json          # IntelliSense configuration for developers
✅ docs/                  # Additional documentation
   ✅ QUICK_START.md
   ✅ DEV_TIPS.md
   ✅ REALTIME_EXPLAINED.md
   ✅ ESCAPE_FEATURE.md
```

### **Test Files** (Optional)
```
⚠️ test.html             # Basic test page
⚠️ demo-*.html           # Demo pages for features
⚠️ test-*.html           # Feature test pages
```
> You can include these if you want others to test locally, or exclude them to keep repo clean.

---

## ❌ Files to EXCLUDE

### **DO NOT Upload These:**
```
❌ node_modules/          # Too large (1000+ files), users run npm install
❌ web-ext-artifacts/     # Build outputs, regenerated locally
❌ *.zip                  # Packaged extensions
❌ *.crx                  # Signed extensions
❌ *.pem                  # Private keys
❌ .DS_Store              # macOS system files
❌ Thumbs.db              # Windows system files
❌ package-lock.json      # Optional (some include, some exclude)
```

### **Optional to Exclude:**
```
❌ .vscode/               # Personal VS Code settings (can include if helpful)
❌ test files             # If you don't want to share test pages
```

---

## 🚀 Quick Upload Steps

### 1. **Create .gitignore** (Already done)
The `.gitignore` file is already set up to exclude unnecessary files.

### 2. **Add Icons** (If not already present)
Create an `icons/` folder and add:
- `icon16.png` (16x16 pixels)
- `icon48.png` (48x48 pixels)
- `icon128.png` (128x128 pixels)

You can use a lightning bolt or "O" logo matching the ⚡ theme.

### 3. **Add a LICENSE file**
Choose a license and create `LICENSE` file:

**ISC License** (Simple and permissive):
```
ISC License

Copyright (c) 2025, [Your Name]

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
```

**Or use MIT License:**
```
MIT License

Copyright (c) 2025 [Your Name]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### 4. **Initialize Git and Push**

```bash
# Navigate to project folder
cd autofillx-extension

# Initialize git (if not already done)
git init

# Add all files (respects .gitignore)
git add .

# Check what will be committed (verify node_modules is NOT listed)
git status

# Commit
git commit -m "Initial commit: Overclok Chrome Extension - Variables utility"

# Add remote (replace with your GitHub repo URL)
git remote add origin https://github.com/yourusername/overclok-extension.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## 📋 Pre-Upload Checklist

Before uploading to GitHub, verify:

- [ ] `node_modules/` is NOT in your commit (check `git status`)
- [ ] Icons folder exists with at least placeholder images
- [ ] LICENSE file is created
- [ ] README.md is updated (already done ✅)
- [ ] .gitignore is properly configured (already done ✅)
- [ ] Test the extension locally one more time
- [ ] Remove any API keys or sensitive data

---

## 📊 Folder Structure on GitHub

Your GitHub repo will look like this:

```
overclok-extension/
├── .gitignore
├── LICENSE
├── README.md
├── manifest.json
├── background.js
├── content.js
├── package.json
├── jsconfig.json
├── popup/
│   ├── popup.html
│   ├── popup.js
│   └── popup.css
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── docs/
    ├── QUICK_START.md
    ├── DEV_TIPS.md
    ├── REALTIME_EXPLAINED.md
    └── ESCAPE_FEATURE.md
```

**Size**: Should be under 1 MB (without node_modules)

---

## 🎯 Summary

### Minimum Required Files (6 files + icons):
1. `manifest.json`
2. `background.js`
3. `content.js`
4. `popup/popup.html`
5. `popup/popup.js`
6. `popup/popup.css`
7. `icons/` folder with images
8. `README.md`
9. `LICENSE`
10. `.gitignore`

### Recommended Addition:
- `package.json` (so others can `npm install`)
- `jsconfig.json` (for developer IntelliSense)

### Total Size: ~500 KB (without node_modules, test files)

---

## 🔗 After Upload

1. **Add a GitHub description**: "Overclok - Swiss-knife Chrome extension for productivity (Variables utility with real-time autofill)"
2. **Add topics**: `chrome-extension`, `autofill`, `productivity`, `javascript`, `manifest-v3`
3. **Enable Issues**: So users can report bugs
4. **Add GitHub badges** to README (optional)

---

## ✨ Ready to Upload!

Everything is configured. Just run the git commands above and your extension will be on GitHub! 🚀
