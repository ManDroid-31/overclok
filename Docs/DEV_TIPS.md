# Quick Development Guide

## Fast Local Testing (No Unpacking!)

Instead of manually unpacking every time, use:

```bash
npm run dev
```

This launches Chrome with your extension and **auto-reloads** when you save files!

## Even Faster: Use Extension Reloader

For instant reload without terminal:

1. Install [Extensions Reloader](https://chrome.google.com/webstore/detail/extensions-reloader/fimgfedafeadlieiabdeeaodndnlbhid)
2. Make changes to your code
3. Click the Extensions Reloader icon (reloads all unpacked extensions)
4. Much faster than going to chrome://extensions

## Quick Test Page

Create an `test.html` in the project root:

```html
<!DOCTYPE html>
<html>
<head><title>Autofill Test</title></head>
<body>
  <h1>Test Overclok Autofill</h1>
  <form>
    <input type="text" placeholder="Type [email] here" />
    <input type="text" placeholder="Type #name# here" />
    <textarea placeholder="Type .address. here"></textarea>
  </form>
  
  <!-- Test dynamic inputs -->
  <button onclick="addInput()">Add Dynamic Input</button>
  <div id="container"></div>
  
  <script>
    function addInput() {
      const input = document.createElement('input');
      input.placeholder = 'Dynamic input - type [phone]';
      document.getElementById('container').appendChild(input);
    }
  </script>
</body>
</html>
```

Open it with: `file:///d:/Projects/chrome_extension/autofillx-extension/test.html`

## IntelliSense Tips

- Type `chrome.` and wait for autocomplete
- Hover over any Chrome API to see docs
- JSDoc comments show parameter types
- Errors appear as you type (red squiggles)

## Common Workflow

1. **First time**: `npm install` (installs Chrome types)
2. **Development**: `npm run dev` (auto-reload browser)
3. **Quick changes**: Edit → Save → Extension auto-reloads
4. **Testing**: Use test.html or real websites
5. **Debugging**: F12 DevTools → Console tab

## Keyboard Shortcuts in VS Code

- `Ctrl+Space` - Trigger IntelliSense manually
- `F12` - Go to definition
- `Shift+F12` - Find all references
- `Ctrl+.` - Quick fix (when you see red squiggles)

## Manifest Changes

If you edit `manifest.json`, you **must** reload the extension:
- Stop `npm run dev` and restart, OR
- Go to `chrome://extensions/` and click reload

## Debugging Tips

**See what keys are loaded:**
```javascript
// Add to content.js temporarily
console.log('Cached keys:', cachedKeys);
```

**Test MutationObserver:**
```javascript
// Check if observer is running
console.log('Observer active:', observer);
```

**Force autofill manually:**
Open DevTools Console on any page and run:
```javascript
document.querySelector('input').value = '[test]';
```

Then the extension should replace it.
