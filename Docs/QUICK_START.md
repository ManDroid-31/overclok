# ⚡ Quick Start Guide

## 🎯 Problem Solved!

You said the extension development was **too time-consuming** with repeated unpacking. That's fixed!

**BONUS**: The extension is now **REAL-TIME** - it autofills **AS YOU TYPE**! 🚀

---

## 🚀 Get Started in 3 Steps

### 1️⃣ Install Dependencies (One-Time)
```bash
npm install
```

### 2️⃣ Start Development Mode
```bash
npm run dev
```

This will:
- ✅ Open Chrome with your extension loaded
- ✅ Auto-reload when you save any file
- ✅ No more manual unpacking!

### 3️⃣ Make Changes & Watch Magic
1. Edit any `.js`, `.html`, or `.css` file
2. Press `Ctrl+S` to save
3. Extension reloads automatically!
4. Refresh your test page to see changes

---

## 📝 Test Your Extension

### Option A: Use Test Page
```bash
# Open in Chrome
start test.html
```

Then:
1. Click extension icon
2. Add key: `email` = `test@example.com`
3. Type `[email]` in any input field
4. Watch it autofill instantly!

### Option B: Test on Real Websites
1. Go to any website (Gmail, Twitter, etc.)
2. The extension will detect all inputs
3. Type patterns like `[name]`, `#phone#`, `.address.`

---

## 💡 IntelliSense Now Works!

Type `chrome.` in any JS file and you'll see:
- All Chrome APIs with autocomplete
- Parameter hints
- Inline documentation

**Before**: You had to check docs constantly  
**After**: Everything is right in VS Code!

---

## 🎯 What's Real-Time Now?

Your extension now:
- ✅ Detects inputs added by JavaScript (React, Vue, etc.)
- ✅ Updates all tabs when you change keys in popup
- ✅ Works on Single Page Applications
- ✅ No page refresh needed for new inputs

**Test it**: Open `test.html`, click "Add Dynamic Input", and type a pattern!

---

## 🆘 Quick Troubleshooting

**`npm run dev` doesn't work?**
```bash
# Make sure you ran npm install first
npm install

# Try again
npm run dev
```

**IntelliSense not showing?**
```bash
# Reload VS Code
Ctrl+Shift+P → "Reload Window"
```

**Extension not autofilling?**
1. Open DevTools (F12)
2. Check Console for "Overclok autofill active"
3. Make sure you added keys in the popup

---

## 📚 More Help?

- **Full Guide**: See `README.md`
- **Quick Tips**: See `DEV_TIPS.md`
- **All Improvements**: See `IMPROVEMENTS.md`

---

## 🎉 You're All Set!

**Old workflow**: Edit → Go to chrome://extensions → Click reload → Go back → Refresh → Test (30-60 seconds)

**New workflow**: Edit → Save → Test (2 seconds)

**Enjoy your 15x faster development! 🚀**
