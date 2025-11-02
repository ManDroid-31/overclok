const keyInput = /** @type {HTMLInputElement} */ (document.getElementById("key"));
const valueInput = /** @type {HTMLInputElement} */ (document.getElementById("value"));
const saveBtn = /** @type {HTMLButtonElement} */ (document.getElementById("save"));
const list = /** @type {HTMLUListElement} */ (document.getElementById("list"));
const keyCount = /** @type {HTMLSpanElement} */ (document.getElementById("keyCount"));
const emptyState = /** @type {HTMLDivElement} */ (document.getElementById("emptyState"));
const exportBtn = /** @type {HTMLButtonElement} */ (document.getElementById("exportBtn"));
const importBtn = /** @type {HTMLButtonElement} */ (document.getElementById("importBtn"));
const copyBtn = /** @type {HTMLButtonElement} */ (document.getElementById("copyBtn"));
const clearBtn = /** @type {HTMLButtonElement} */ (document.getElementById("clearBtn"));
const fileInput = /** @type {HTMLInputElement} */ (document.getElementById("fileInput"));
const toggleInfo = /** @type {HTMLButtonElement} */ (document.getElementById("toggleInfo"));
const infoContent = /** @type {HTMLDivElement} */ (document.getElementById("infoContent"));
const toggleList = /** @type {HTMLButtonElement} */ (document.getElementById("toggleList"));

/**
 * Show status message
 * @param {string} message
 * @param {string} type - "success" or "error"
 */
function showStatus(message, type = "success") {
  const statusMsg = document.getElementById("statusMsg");
  if (!statusMsg) return;
  
  statusMsg.textContent = message;
  statusMsg.style.background = type === "success" ? "#10B981" : "#EF4444";
  statusMsg.classList.add("show");
  
  setTimeout(() => {
    statusMsg.classList.remove("show");
  }, 2000);
}

/**
 * Refresh the keys list display
 */
function refreshList() {
  chrome.storage.local.get("autofillKeys", ({ autofillKeys }) => {
    const keys = autofillKeys || {};
    const count = Object.keys(keys).length;
    
    // Update count
    keyCount.textContent = count.toString();
    
    // Show/hide empty state
    if (count === 0) {
      list.style.display = "none";
      emptyState.style.display = "block";
    } else {
      list.style.display = "block";
      emptyState.style.display = "none";
    }
    
    // Build list
    list.innerHTML = "";
    for (const [k, v] of Object.entries(keys)) {
      const li = document.createElement("li");
      
      const keyInfo = document.createElement("div");
      keyInfo.className = "key-info";
      
      const keyName = document.createElement("div");
      keyName.className = "key-name";
      keyName.textContent = k;
      
      const keyValue = document.createElement("div");
      keyValue.className = "key-value";
      keyValue.textContent = v;
      
      keyInfo.appendChild(keyName);
      keyInfo.appendChild(keyValue);
      
      const keyActions = document.createElement("div");
      keyActions.className = "key-actions";
      
      const copyKeyBtn = document.createElement("button");
      copyKeyBtn.textContent = "📋";
      copyKeyBtn.title = "Copy value";
      copyKeyBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(v);
        showStatus(`Copied "${k}"`);
      });
      
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "🗑️";
      deleteBtn.className = "delete-btn";
      deleteBtn.title = "Delete";
      deleteBtn.addEventListener("click", () => {
        if (confirm(`Delete "${k}"?`)) {
          deleteKey(k);
        }
      });
      
      keyActions.appendChild(copyKeyBtn);
      keyActions.appendChild(deleteBtn);
      
      li.appendChild(keyInfo);
      li.appendChild(keyActions);
      list.appendChild(li);
    }
  });
}

/**
 * Delete a specific key
 * @param {string} key
 */
function deleteKey(key) {
  chrome.storage.local.get("autofillKeys", ({ autofillKeys }) => {
    const updated = { ...(autofillKeys || {}) };
    delete updated[key];
    
    chrome.runtime.sendMessage({ action: "setKeys", keys: updated }, () => {
      showStatus(`Deleted "${key}"`);
      broadcastToTabs(updated);
      refreshList();
    });
  });
}

/**
 * Broadcast keys to all tabs
 * @param {Object} keys
 */
function broadcastToTabs(keys) {
  chrome.tabs.query({}, (tabs) => {
    console.log(`Broadcasting to ${tabs.length} tabs...`);
    tabs.forEach((tab) => {
      if (tab.url && (tab.url.startsWith('chrome://') || tab.url.startsWith('chrome-extension://'))) {
        return;
      }
      
      chrome.tabs.sendMessage(tab.id, { 
        action: "keysUpdated", 
        keys: keys 
      }).catch(() => {});
    });
  });
}

// Save button
saveBtn.addEventListener("click", () => {
  const key = keyInput.value.trim();
  const value = valueInput.value.trim();
  
  if (!key || !value) {
    showStatus("Enter both key and value!", "error");
    return;
  }
  
  chrome.storage.local.get("autofillKeys", ({ autofillKeys }) => {
    const updated = { ...(autofillKeys || {}), [key]: value };
    
    chrome.runtime.sendMessage({ action: "setKeys", keys: updated }, () => {
      showStatus(`Added "${key}"`);
      broadcastToTabs(updated);
      keyInput.value = "";
      valueInput.value = "";
      refreshList();
    });
  });
});

// Export JSON
exportBtn.addEventListener("click", () => {
  chrome.storage.local.get("autofillKeys", ({ autofillKeys }) => {
    const keys = autofillKeys || {};
    const json = JSON.stringify(keys, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `overclok-keys-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showStatus("Exported keys");
  });
});

// Import JSON
importBtn.addEventListener("click", () => {
  fileInput.click();
});

fileInput.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const imported = JSON.parse(event.target?.result);
      
      if (typeof imported !== "object" || imported === null) {
        throw new Error("Invalid format");
      }
      
      chrome.storage.local.get("autofillKeys", ({ autofillKeys }) => {
        const merged = { ...(autofillKeys || {}), ...imported };
        
        chrome.runtime.sendMessage({ action: "setKeys", keys: merged }, () => {
          showStatus(`Imported ${Object.keys(imported).length} keys`);
          broadcastToTabs(merged);
          refreshList();
        });
      });
    } catch (err) {
      showStatus("Invalid JSON file", "error");
    }
  };
  reader.readAsText(file);
  fileInput.value = "";
});

// Copy all as JSON
copyBtn.addEventListener("click", () => {
  chrome.storage.local.get("autofillKeys", ({ autofillKeys }) => {
    const json = JSON.stringify(autofillKeys || {}, null, 2);
    navigator.clipboard.writeText(json);
    showStatus("Copied all keys");
  });
});

// Clear all
clearBtn.addEventListener("click", () => {
  if (!confirm("Delete all keys?")) return;
  
  chrome.runtime.sendMessage({ action: "setKeys", keys: {} }, () => {
    showStatus("Cleared all keys");
    broadcastToTabs({});
    refreshList();
  });
});

// Toggle info
toggleInfo.addEventListener("click", () => {
  const isHidden = infoContent.style.display === "none";
  infoContent.style.display = isHidden ? "block" : "none";
  const arrow = toggleInfo.querySelector(".toggle-arrow");
  if (arrow) {
    arrow.classList.toggle("rotated", isHidden);
  }
});

// Toggle list
toggleList.addEventListener("click", () => {
  const keysSection = list.parentElement;
  if (!keysSection) return;
  
  const isHidden = list.style.display === "none" && emptyState.style.display === "none";
  if (isHidden) {
    refreshList(); // Will show appropriate state
  } else {
    list.style.display = "none";
    emptyState.style.display = "none";
  }
  toggleList.textContent = isHidden ? "▼" : "▶";
});

document.addEventListener("DOMContentLoaded", refreshList);

