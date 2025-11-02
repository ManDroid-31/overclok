/**
 * @typedef {Object.<string, string>} AutofillKeys
 */

/** @type {AutofillKeys|null} */
let cachedKeys = null;

/**
 * Fetch autofill keys from storage
 * @returns {Promise<AutofillKeys>}
 */
async function getKeys() {
  return new Promise((resolve) => {
    chrome.runtime.sendMessage({ action: "getKeys" }, (keys) => {
      resolve(keys || {});
    });
  });
}

/**
 * Process a single input element for autofill
 * @param {HTMLInputElement|HTMLTextAreaElement} el - The input element
 * @param {AutofillKeys} keys - The autofill keys object
 * @returns {boolean} - Returns true if autofill happened
 */
function processElement(el, keys) {
  const val = el.value;
  console.log(val)
  if (!val) return false;

  let newValue = val;
  let replaced = false;
  

  // TODO: add exception in case user wants to add keys, not on priority for now
  // Return if of [[key]], ##key##, ..key.. in the text, if user wants exact key to be used
  // Replace patterns like [[key]], ##key##, or ..key.. with their stored values
  // newValue = newValue.replace(/\[\[([^\]]+)\]\]|##([^#]+)##|\.\.([^\.]+)\.\./g, (match, key1, key2, key3) => {
  //   const keyName = key1 || key2 || key3; // whichever matched
  //   if (keys[keyName]) {
  //     replaced = true;
  //     console.log(val,match);
  //     // return ;
  //   }
  //   // return match; // leave original if no key found
  //   console.log(match.lastIndexOf("["),match.indexOf("]")+1)
  //   return match.slice(match.lastIndexOf("["),match.indexOf("]"));
  // });



  // Replace ALL occurrences of [key], #key#, .key. in the text
  // Pattern 1: [key]
  newValue = newValue.replace(/\[([^\]]+)\]/g, (match, keyName) => {
    if (keys[keyName]) {
      replaced = true;
      return keys[keyName];
    }
    return match; // Keep original if key not found
  });

  // Pattern 2: #key#
  newValue = newValue.replace(/#([^#]+)#/g, (match, keyName) => {
    if (keys[keyName]) {
      replaced = true;
      return keys[keyName];
    }
    return match;
  });

  // Pattern 3: .key.
  newValue = newValue.replace(/\.([^.]+)\./g, (match, keyName) => {
    if (keys[keyName]) {
      replaced = true;
      return keys[keyName];
    }
    return match;
  });

  if (replaced) {
    el.value = newValue;
    // Dispatch input event for frameworks that rely on it
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  }
  
  return false;
}

/**
 * Attach real-time input listener to an element
 * @param {HTMLInputElement|HTMLTextAreaElement} el - The input element
 */
function attachInputListener(el) {
  // Avoid attaching multiple listeners
  if (el.dataset.overclokedListenerAttached) return;
  el.dataset.overclokedListenerAttached = "true";

  el.addEventListener('input', (e) => {
    if (!cachedKeys || Object.keys(cachedKeys).length === 0) return;
    
    // Use setTimeout to process after the input value is fully updated
    setTimeout(() => {
      processElement(el, cachedKeys);
    }, 0);
  });
}

/**
 * Scan and autofill all input elements
 * @param {AutofillKeys} keys - The autofill keys object
 */
function autofillAll(keys) {
  const elements = document.querySelectorAll("input, textarea");
  elements.forEach((el) => {
    if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
      processElement(el, keys);
      attachInputListener(el);
    }
  });
}

/**
 * Initialize autofill on page load
 */
async function init() {
  cachedKeys = await getKeys();
  if (!cachedKeys || Object.keys(cachedKeys).length === 0) return;

  console.log("Overclok autofill active with keys:", Object.keys(cachedKeys));
  
  // Initial autofill
  autofillAll(cachedKeys);

  // Watch for new elements added to the page (SPA support)
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) {
          const element = /** @type {Element} */ (node);
          // Check if the added node is an input/textarea
          if (element.matches && element.matches("input, textarea")) {
            if (element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement) {
              attachInputListener(element);
              processElement(element, cachedKeys);
            }
          }
          // Check children
          if (element.querySelectorAll) {
            const inputs = element.querySelectorAll("input, textarea");
            inputs.forEach((el) => {
              if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
                attachInputListener(el);
                processElement(el, cachedKeys);
              }
            });
          }
        }
      });
    });
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}

// Listen for storage updates from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "keysUpdated") {
    console.log("🔄 Received keysUpdated message");
    console.log("📦 Old keys:", Object.keys(cachedKeys || {}));
    console.log("📦 New keys:", Object.keys(message.keys || {}));
    
    cachedKeys = message.keys;
    
    // Immediately reprocess ALL inputs with new keys
    console.log("🔍 Re-processing all inputs...");
    const elements = document.querySelectorAll("input, textarea");
    let processedCount = 0;
    
    elements.forEach((el) => {
      if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
        if (el.value && (el.value.includes('[') || el.value.includes('#') || el.value.includes('.'))) {
          console.log(`  Checking input with value: "${el.value.substring(0, 50)}..."`);
          const wasReplaced = processElement(el, cachedKeys);
          if (wasReplaced) {
            processedCount++;
            console.log(`  ✅ Replaced! New value: "${el.value.substring(0, 50)}..."`);
          }
        }
      }
    });
    
    console.log(`✅ Processed ${processedCount} inputs with new keys`);
    sendResponse({ success: true, processed: processedCount });
  }
  return true; // Keep channel open
});

// Start when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
