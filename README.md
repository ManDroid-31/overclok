# Overclok Chrome Extension 🚧

<div align="center">

![Chrome](https://img.shields.io/badge/Chrome-Extension-blue?logo=google-chrome)
![License](https://img.shields.io/badge/license-ISC-green)
![Status](https://img.shields.io/badge/status-in%20development-yellow)
![Manifest](https://img.shields.io/badge/manifest-v3-orange)

**Swiss-knife utility for your browser** — Transform repetitive tasks into instant actions

> ⚠️ **Status**: Early development - Variables (autofill) utility is live. More tools coming soon!

[Quick Start](#-quick-start) • [Features](#-features) • [Development](#️-development-setup) • [Contributing](#-contributing)

</div>

![OverClock](https://i.ibb.co/RpjtCt4G/Overclok.png)

---

## 📑 Table of Contents

<details open>
<summary><strong>Click to expand/collapse</strong></summary>

### Getting Started
- [💡 Goal & Vision](#-goal--vision)
- [🚀 Quick Start](#-quick-start)
- [✨ Features](#-features)

### Usage
- [🎮 How It Works (Real-Time)](#-how-it-works-real-time)
- [⚙️ Architecture](#️-architecture)
- [💡 Usage Tips](#-usage-tips)

### Development
- [🛠️ Development Setup](#️-development-setup)
- [🏗️ Project Structure](#️-project-structure)
- [🐞 Debugging & Troubleshooting](#-debugging--troubleshooting)

### Publishing & Contributing
- [📦 Publishing to GitHub](#-publishing-to-github)
- [🤝 Contributing](#-contributing)
- [📝 Roadmap](#-roadmap)

</details>

---

## 💡 Goal & Vision

![Goal of Overclok](https://i.ibb.co/Vc4jjDMd/goal-of-overclok.png)

**Transform Overclok from a simple "filler" tool into a browser command center for developers.**

### Why Overclok?

- ⚡ **Instant Productivity**: No more repetitive typing - automate common inputs
- 🎯 **Real-Time Magic**: See changes happen as you type, not after
- 🔧 **Developer-First**: Built by devs, for devs, with modern workflows in mind
- 🚀 **Extensible**: Modular architecture ready for new utilities

[↑ Back to top](#-table-of-contents)

---

## ✨ Features

### 🔧 Variables Utility (Available Now)

<table>
<tr>
<td width="50%">

**🎯 Real-Time Autofill**
- Fills inputs AS YOU TYPE
- Keystroke-by-keystroke detection
- Zero delay (<10ms response)

**🔄 Live Updates**
- Change keys in popup
- All tabs update instantly
- Cross-tab synchronization

**🚀 Dynamic Detection**
- Works with SPAs (React, Vue, Angular)
- Detects new inputs automatically
- MutationObserver powered

</td>
<td width="50%">

**⌨️ Flexible Patterns**
- `[key]` format
- `#key#` format
- `.key.` format

**🔒 Escape Sequences**
- `[[key]]` → literal `[key]`
- `##key##` → literal `#key#`
- `..key..` → literal `.key.`

**📥 Data Management**
- Import/Export JSON
- Copy to clipboard
- Clear all with one click
- Dark-themed modern UI

</td>
</tr>
</table>

### 🚀 Coming Soon

<details>
<summary><strong>View Planned Features</strong></summary>

- [ ] **Clipboard Manager** - History & favorites
- [ ] **Quick Text Snippets** - Reusable templates
- [ ] **URL Shortener** - Custom short links
- [ ] **Color Picker** - Extract & save colors
- [ ] **AI Command Bar** - ChatGPT/Gemini integration
- [ ] **Context-Aware Autofill** - AI-powered suggestions
- [ ] **DOM Inspector Lite** - Quick element analysis
- [ ] **Palette Saver** - Color scheme management

</details>

[↑ Back to top](#-table-of-contents)

---

## 🚀 Quick Start

### 📥 Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/overclok-extension.git
cd overclok-extension

# Install dependencies (optional, for development)
npm install
```

**Load in Chrome:**

1. Open Chrome → `chrome://extensions/`
2. Enable **Developer mode** (top-right toggle)
3. Click **Load unpacked**
4. Select the `overclok-extension` folder

### 🎯 Basic Usage

<table>
<tr>
<th>Step</th>
<th>Action</th>
<th>Screenshot/Example</th>
</tr>
<tr>
<td><strong>1️⃣</strong></td>
<td>Click extension icon<br>Add a key-value pair</td>
<td><code>email → test@example.com</code></td>
</tr>
<tr>
<td><strong>2️⃣</strong></td>
<td>Visit any website<br>Type pattern in input field</td>
<td><code>[email]</code> or <code>#email#</code></td>
</tr>
<tr>
<td><strong>3️⃣</strong></td>
<td>Watch magic happen<br>Auto-replaces instantly!</td>
<td><code>test@example.com</code> ✨</td>
</tr>
</table>

### 📚 Pattern Examples

```text
Type this:          Get this:
─────────────────   ───────────────────────
[email]          →  test@example.com
#phone#          →  +1234567890
.name.           →  John Doe
[address]        →  123 Main St

Escape sequences:
[[email]]        →  [email]  (literal)
##phone##        →  #phone#  (literal)
..name..         →  .name.   (literal)
```

[↑ Back to top](#-table-of-contents)

---

## 🎮 How It Works (Real-Time)

### The Magic Behind the Scenes

```mermaid
graph LR
    A[Type '[email]'] --> B[Keystroke Detected]
    B --> C[Pattern Matched]
    C --> D[Instant Replace]
    D --> E[test@example.com]
    
    style A fill:#4a90e2
    style E fill:#7ed321
```

**Step-by-Step:**

1. **Type a pattern** → Start typing `[email]` in any input field
2. **Instant detection** → Every keystroke is monitored in real-time
3. **Auto-complete** → Closing bracket triggers instant replacement
4. **Zero delay** → Autofills in <10ms (imperceptible to humans)

**No shortcuts. No clicking. No page refresh. Just type!**

### 🎯 Pattern Matching Priority

All three pattern types work equally:

| Pattern | Use Case | Example |
|---------|----------|---------|
| `[key]` | General purpose | `[email]`, `[password]` |
| `#key#` | Avoid markdown conflicts | `#username#`, `#token#` |
| `.key.` | Dot notation preference | `.apiKey.`, `.env.` |

[↑ Back to top](#-table-of-contents)

---

## ⚙️ Architecture

### System Design

```
┌─────────────────────────────────────────────────────┐
│                   Chrome Browser                     │
├─────────────────────────────────────────────────────┤
│                                                       │
│  ┌──────────────┐    ┌──────────────┐              │
│  │   Popup UI   │◄───┤  Background  │              │
│  │  (popup.js)  │    │   Service    │              │
│  │              │───►│   Worker     │              │
│  └──────────────┘    └──────┬───────┘              │
│                              │                       │
│                              ▼                       │
│                     ┌────────────────┐              │
│                     │ Chrome Storage │              │
│                     │  (Local API)   │              │
│                     └────────┬───────┘              │
│                              │                       │
│                              ▼                       │
│  ┌──────────────────────────────────────────┐      │
│  │         Content Scripts (All Tabs)        │      │
│  │  ┌─────────────┐   ┌─────────────────┐   │      │
│  │  │   Pattern   │   │  MutationObserver│   │      │
│  │  │  Detector   │   │  (Dynamic DOM)   │   │      │
│  │  └─────────────┘   └─────────────────┘   │      │
│  └──────────────────────────────────────────┘      │
│                                                       │
└─────────────────────────────────────────────────────┘
```

### Component Breakdown

<details>
<summary><strong>1. Content Script (content.js)</strong></summary>

**Responsibilities:**
- ✅ Runs on all webpages (`<all_urls>` permission)
- ✅ Scans inputs for patterns: `[key]`, `#key#`, `.key.`
- ✅ Handles escape sequences: `[[key]]`, `##key##`, `..key..`
- ✅ MutationObserver watches for dynamic inputs
- ✅ Real-time keystroke detection via event listeners
- ✅ Listens for `keysUpdated` messages

**Key Technologies:**
- MutationObserver API
- Input Event Listeners
- Pattern Matching (RegEx)

</details>

<details>
<summary><strong>2. Background Script (background.js)</strong></summary>

**Responsibilities:**
- ✅ Service worker (Manifest V3 compliant)
- ✅ Manages `chrome.storage.local` for persistence
- ✅ Message relay between popup ↔ content scripts
- ✅ Handles `getKeys` and `setKeys` actions

**Key Technologies:**
- Chrome Storage API
- Chrome Runtime Messaging
- Service Worker Lifecycle

</details>

<details>
<summary><strong>3. Popup UI (popup.html/js/css)</strong></summary>

**Responsibilities:**
- ✅ Modern dark-themed interface
- ✅ Add/Edit/Delete variables
- ✅ Import/Export JSON
- ✅ Copy to clipboard
- ✅ Real-time broadcast to all tabs

**Key Technologies:**
- Vanilla JavaScript (no frameworks)
- CSS Grid & Flexbox
- File API (Import/Export)
- Clipboard API

</details>

[↑ Back to top](#-table-of-contents)

---

## 🛠️ Development Setup

### Prerequisites

| Tool | Version | Purpose |
|------|---------|---------|
| **Node.js** | v20+ | Development dependencies |
| **npm** | Latest | Package management |
| **Chrome** | Latest | Testing environment |
| **VS Code** | Recommended | IntelliSense support |

### Initial Setup

```bash
# 1. Clone repository
git clone https://github.com/yourusername/overclok-extension.git
cd overclok-extension

# 2. Install dependencies
npm install

# 3. Load extension in Chrome
# Chrome → chrome://extensions/ → Developer mode → Load unpacked
```

### Development Workflow

#### Option A: Auto-Reload (Recommended)

```bash
npm run dev
```

**Benefits:**
- ✅ Launches Chrome with extension loaded
- ✅ Auto-reloads on file changes
- ✅ Skips manual unpacking

**Note:** Uses `web-ext` (designed for Firefox but works with Chrome)

#### Option B: Manual Reload (Traditional)

1. Make code changes
2. Go to `chrome://extensions/`
3. Click reload icon on your extension
4. Refresh test pages

### Testing Checklist

- [ ] **Create variables** in popup
- [ ] **Test autofill** on various websites
- [ ] **Test SPA detection** (Gmail, Twitter)
- [ ] **Test real-time updates** across tabs
- [ ] **Import/Export** functionality
- [ ] **Escape sequences** work correctly

### NPM Scripts

```bash
npm run dev     # Launch Chrome with auto-reload
npm run lint    # Check manifest & code quality
npm run build   # Package as .zip for distribution
```

[↑ Back to top](#-table-of-contents)

---

## 🏗️ Project Structure

```
overclok-extension/
│
├── 📄 manifest.json              # Extension config (Manifest V3)
├── 📄 background.js              # Service worker
├── 📄 content.js                 # Page injection script
│
├── 📁 popup/
│   ├── popup.html                # UI layout
│   ├── popup.js                  # Logic & interactions
│   └── popup.css                 # Dark theme styling
│
├── 📁 icons/                     # Extension icons
│   ├── icon16.png                # Toolbar icon
│   ├── icon48.png                # Extension management
│   └── icon128.png               # Chrome Web Store
│
├── 📁 public/
│   └── goal_of_overclok.png      # README assets
│
├── 📁 docs/                      # Additional documentation
│   ├── QUICK_START.md
│   ├── DEV_TIPS.md
│   ├── REALTIME_EXPLAINED.md
│   └── ESCAPE_FEATURE.md
│
├── 📄 package.json               # npm dependencies
├── 📄 jsconfig.json              # VS Code IntelliSense
├── 📄 .gitignore                 # Git exclusions
└── 📄 README.md                  # This file
```

### Key Files Explained

| File | Purpose | Tech Stack |
|------|---------|------------|
| `manifest.json` | Extension metadata & permissions | JSON Schema V3 |
| `content.js` | Autofill logic & DOM manipulation | Vanilla JS, MutationObserver |
| `background.js` | Storage & message handling | Service Worker API |
| `popup/*` | User interface | HTML5, CSS3, ES6+ |

[↑ Back to top](#-table-of-contents)

---

## 🐞 Debugging & Troubleshooting

### Debugging Tools

<table>
<tr>
<th>Component</th>
<th>How to Debug</th>
<th>What to Check</th>
</tr>
<tr>
<td><strong>Background Script</strong></td>
<td>
1. <code>chrome://extensions/</code><br>
2. Click "service worker"
</td>
<td>
• Storage operations<br>
• Message passing<br>
• Error logs
</td>
</tr>
<tr>
<td><strong>Content Script</strong></td>
<td>
1. Open webpage<br>
2. F12 → Console
</td>
<td>
• "Overclok active" log<br>
• Pattern detection<br>
• Input listeners
</td>
</tr>
<tr>
<td><strong>Popup</strong></td>
<td>
1. Right-click extension icon<br>
2. "Inspect popup"
</td>
<td>
• UI interactions<br>
• Storage reads/writes<br>
• Export/import errors
</td>
</tr>
</table>

### Common Issues & Solutions

<details>
<summary><strong>❌ Autofill Not Working</strong></summary>

**Symptoms:** Pattern doesn't replace

**Solutions:**
1. ✅ Verify variables saved (click extension icon)
2. ✅ Check console for "Overclok autofill active"
3. ✅ Confirm pattern format: `[key]`, `#key#`, or `.key.`
4. ✅ Refresh page after loading extension
5. ✅ Check input field isn't `readonly` or `disabled`

</details>

<details>
<summary><strong>❌ Import/Export Fails</strong></summary>

**Symptoms:** JSON file errors

**Solutions:**
1. ✅ Validate JSON format: `{"key": "value"}`
2. ✅ Check file encoding (UTF-8)
3. ✅ Open browser console for specific errors
4. ✅ Ensure no special characters in keys

</details>

<details>
<summary><strong>❌ IntelliSense Not Working</strong></summary>

**Symptoms:** No autocomplete in VS Code

**Solutions:**
1. ✅ Run `npm install` to get `@types/chrome`
2. ✅ Reload VS Code (Ctrl+Shift+P → "Reload Window")
3. ✅ Verify `jsconfig.json` exists
4. ✅ Check VS Code JS/TS language server is active

</details>

<details>
<summary><strong>❌ Image Not Showing in README</strong></summary>

**Symptoms:** Broken image on GitHub

**Solutions:**
1. ✅ Verify `public/goal_of_overclok.png` exists
2. ✅ Check file name case sensitivity
3. ✅ Ensure `public/` not in `.gitignore`
4. ✅ Commit and push image to GitHub
5. ✅ Wait for GitHub CDN cache refresh (~5 min)

</details>

[↑ Back to top](#-table-of-contents)

---

## 💡 Usage Tips

### Pro Tips

| Tip | Description | Example |
|-----|-------------|---------|
| **🎯 Use Consistent Patterns** | Stick to one pattern type per project | `[email]` everywhere, or `#email#` everywhere |
| **🔐 Escape When Needed** | Show literal patterns in documentation | `[[api_key]]` to display `[api_key]` |
| **📥 Backup Regularly** | Export variables weekly | Click "Export" → Save JSON |
| **🚀 Test in Incognito** | Verify clean-state behavior | Ctrl+Shift+N → Load extension |
| **📝 Use Descriptive Keys** | Avoid ambiguous names | `work_email` not `email1` |

### Best Practices

```javascript
// ✅ Good key naming
email_personal
email_work
api_key_prod
api_key_dev

// ❌ Avoid ambiguous keys
email1
email2
key
test
```

### Performance Considerations

- **Lightweight**: Extension adds <50KB to browser
- **Fast**: Pattern detection in <10ms
- **Efficient**: MutationObserver uses minimal CPU
- **Scalable**: Tested with 100+ variables

[↑ Back to top](#-table-of-contents)

---

## 📦 Publishing to GitHub

### Pre-Publishing Checklist

#### ✅ Essential Files

```
✅ manifest.json
✅ background.js
✅ content.js
✅ popup/ (all files)
✅ icons/ (create if missing)
✅ public/goal_of_overclok.png
✅ README.md
✅ LICENSE
```

#### 📦 Optional but Recommended

```
✅ package.json
✅ jsconfig.json
✅ .gitignore
✅ docs/ folder
```

#### ❌ DO NOT Upload

```
❌ node_modules/ (users run npm install)
❌ web-ext-artifacts/
❌ *.zip (build outputs)
❌ .DS_Store
❌ .vscode/ (optional)
```

### Sample .gitignore

```gitignore
# Dependencies
node_modules/

# Build outputs
web-ext-artifacts/
*.zip

# OS files
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/

# Logs
*.log
npm-debug.log*
```

### Git Workflow

```bash
# Initialize repository
git init
git add .
git commit -m "Initial commit: Variables utility"

# Connect to GitHub
git remote add origin https://github.com/yourusername/overclok-extension.git
git branch -M main
git push -u origin main
```

### Creating a Release

```bash
# Create a tagged release
git tag -a v1.0.0 -m "Release v1.0.0: Variables utility"
git push origin v1.0.0

# Or use GitHub's web interface:
# Releases → Draft new release → Tag v1.0.0
```

[↑ Back to top](#-table-of-contents)

---

## 🤝 Contributing

We welcome contributions! Here's how to get started:

### Contribution Workflow

```mermaid
graph LR
    A[Fork Repo] --> B[Create Branch]
    B --> C[Make Changes]
    C --> D[Test Locally]
    D --> E[Commit]
    E --> F[Push]
    F --> G[Open PR]
    
    style G fill:#7ed321
```

### Step-by-Step

1. **Fork** the repository
2. **Clone** your fork: `git clone https://github.com/yourusername/overclok-extension.git`
3. **Create** a branch: `git checkout -b feature/new-utility`
4. **Make** your changes
5. **Test** thoroughly (see [Testing Checklist](#development-workflow))
6. **Commit**: `git commit -m "Add clipboard manager utility"`
7. **Push**: `git push origin feature/new-utility`
8. **Open** a Pull Request

### Contribution Guidelines

- ✅ Follow existing code style
- ✅ Add JSDoc comments for functions
- ✅ Test in Chrome & Edge
- ✅ Update README if needed
- ✅ Keep commits atomic & descriptive

### Areas We Need Help

- 🎨 UI/UX improvements
- 📚 Documentation & tutorials
- 🐛 Bug fixes & testing
- 🚀 New utility ideas
- 🌐 Internationalization (i18n)

[↑ Back to top](#-table-of-contents)

---

## 📝 Roadmap

### Current Status (v0.1.0)

- [x] ✅ Variables utility with real-time autofill
- [x] ✅ Escape sequences for literal patterns
- [x] ✅ Import/Export JSON functionality
- [x] ✅ Copy to clipboard
- [x] ✅ Dark theme UI

### Planned Features

#### v0.2.0 (Next Release)
- [ ] Clipboard manager with history
- [ ] Quick text snippets
- [ ] Settings page with preferences
- [ ] Keyboard shortcuts customization

#### v0.3.0
- [ ] URL shortener utility
- [ ] Color picker with palette saver
- [ ] DOM inspector lite
- [ ] Export to CSV format

#### v1.0.0 (Major Release)
- [ ] AI Command Bar (ChatGPT/Gemini)
- [ ] Context-aware autofill (AI-powered)
- [ ] Cloud sync with account login
- [ ] Chrome Web Store publication
- [ ] Firefox compatibility

### Long-Term Vision

- 🌐 Multi-browser support (Chrome, Firefox, Edge, Safari)
- 🤖 Advanced AI integrations
- 🔗 API for third-party extensions
- 📊 Usage analytics & insights
- 🎨 Customizable themes

[↑ Back to top](#-table-of-contents)

---

## 🛠️ Technical Details

| Aspect | Details |
|--------|---------|
| **Manifest Version** | V3 (latest Chrome standard) |
| **Permissions** | `storage`, `activeTab` |
| **Content Script Injection** | `document_start` on `<all_urls>` |
| **Framework** | Vanilla JavaScript (zero dependencies) |
| **Storage** | Chrome Storage Local API (sync-compatible) |
| **Real-Time** | MutationObserver + Input Event Listeners |
| **Cross-Tab Communication** | `chrome.tabs.sendMessage` API |
| **Browser Support** | Chrome 88+, Edge 88+ |

### Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 88+ | ✅ Fully Supported |
| Edge | 88+ | ✅ Fully Supported |
| Firefox | 109+ | 🚧 Planned (Manifest V3) |
| Safari | 15+ | 📋 Future Consideration |

[↑ Back to top](#-table-of-contents)

---

## 📄 License

**ISC License**

Copyright (c) 2024 Overclok Contributors

Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted, provided that the above copyright notice and this permission notice appear in all copies.

[View Full License](./LICENSE)

---

## 🙏 Acknowledgments

- Inspired by developer productivity tools like TextExpander, IT IS NOT
- Built with guidance from Chrome Extension documentation, IT IS NOT
- Community feedback & feature requests, IT IS THING I WANT

---

## 📞 Support & Contact

- **Issues**: [GitHub Issues](https://github.com/ManDroid-31/overclok-extension/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/overclok-extension/discussions)
- **Email**: your.email@example.com

---

<div align="center">

**Made with 🔥 By  ManDroid-31**

⭐ **Star this repo** if you find it useful!

[Report Bug](https://github.com/yourusername/overclok-extension/issues) • [Request Feature](https://github.com/yourusername/overclok-extension/issues) • [View Demo](https://youtu.be/demo)

</div>

---

[↑ Back to top](#-table-of-contents)
