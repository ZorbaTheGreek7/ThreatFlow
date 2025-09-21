# 🧪 ThreatFlow Comprehensive Testing Guide

## 🎯 **Quick Start Testing**

### **Method 1: Browser Console Testing (Recommended)**

1. **Open ThreatFlow** in your browser: http://localhost:3002/
2. **Open Browser Console** (F12 → Console tab)
3. **Copy and paste** the test script:

```javascript
// Copy the entire content of test-all-features.js and paste it here
// Then run:
const tester = new ThreatFlowTester();
tester.runAllTests();
```

### **Method 2: File Import Specific Testing**

1. **Open Browser Console** on ThreatFlow page
2. **Copy and paste** the debug script:

```javascript
// Copy the entire content of debug-file-import.js and paste it here
// Then run:
const debugger = new FileImportDebugger();
debugger.runDebugTests();
```

### **Method 3: Standalone File Import Testing**

1. **Open** the `test-file-import.html` file in your browser
2. **Click** "Run All Tests" to test import functionality
3. **Use** "Select File" to test with the sample-threat-model.json

## 📋 **Manual Testing Checklist**

### **🏠 Welcome Page Features**
- [ ] Page loads without errors
- [ ] "Create New Model" button works
- [ ] "Open Existing" button works
- [ ] "Quick Tutorial" button works (if present)
- [ ] Dark mode toggle works
- [ ] Recent models display (if any)
- [ ] Feature cards display correctly
- [ ] Responsive design works on mobile

### **📁 File Import Testing**
- [ ] Click "Open Existing" button
- [ ] File dialog opens
- [ ] Select `sample-threat-model.json`
- [ ] Check browser console for debug messages
- [ ] Model loads successfully
- [ ] Navigation to modeling workspace occurs
- [ ] Model data displays correctly

### **🎨 Modeling Workspace**
- [ ] Canvas renders without errors
- [ ] React Flow controls appear
- [ ] Minimap displays (desktop)
- [ ] Background grid shows
- [ ] Zoom in/out works
- [ ] Pan functionality works
- [ ] Fit view button works
- [ ] Model statistics panel shows correct data

### **📊 Sidebar Functionality**
- [ ] Sidebar sections expand/collapse
- [ ] Stencils tab shows available elements
- [ ] Properties tab shows element details when selected
- [ ] Threats tab displays threat list
- [ ] Analytics tab renders charts
- [ ] All other tabs load without errors

### **🔧 Header Features**
- [ ] Back button returns to welcome page
- [ ] Model name displays correctly
- [ ] Export dropdown works
- [ ] Share functionality works
- [ ] Save button works
- [ ] Dark mode toggle works
- [ ] Notifications icon appears

### **💾 Data Persistence**
- [ ] Models save to localStorage
- [ ] Recent models persist between sessions
- [ ] Auto-save functionality works
- [ ] UI state persists (grid, zoom, etc.)

## 🐛 **Common Issues & Solutions**

### **File Import Not Working**
**Symptoms:** Nothing happens when clicking "Open Existing"

**Debug Steps:**
1. Open browser console
2. Click "Open Existing"
3. Look for error messages
4. Check if file input element exists: `document.querySelector('input[type="file"]')`
5. Verify event listeners are attached

**Possible Fixes:**
- Check if `fileInputRef` is properly connected in App.tsx
- Verify `handleFileSelect` function is working
- Ensure `importFromJSON` function is imported correctly

### **Canvas Not Rendering**
**Symptoms:** Blank workspace or React Flow errors

**Debug Steps:**
1. Check console for React Flow errors
2. Verify React Flow CSS is loaded
3. Check if model data exists

**Possible Fixes:**
- Ensure React Flow dependencies are installed
- Check CSS imports in main.tsx or App.tsx
- Verify model data structure matches expected format

### **Sidebar Tabs Not Working**
**Symptoms:** Clicking tabs doesn't change content

**Debug Steps:**
1. Check if `setSidebarTab` function is working
2. Verify store state updates
3. Look for JavaScript errors

**Possible Fixes:**
- Check Zustand store implementation
- Verify tab click handlers are properly bound
- Ensure conditional rendering logic is correct

### **Dark Mode Issues**
**Symptoms:** Dark mode toggle doesn't work or styles are broken

**Debug Steps:**
1. Check if `dark` class is added to HTML element
2. Verify Tailwind CSS dark mode configuration
3. Check ThemeContext implementation

**Possible Fixes:**
- Ensure Tailwind CSS is configured for dark mode
- Check if ThemeContext is properly wrapped around app
- Verify dark mode styles are included

## 🔍 **Advanced Debugging**

### **React DevTools**
1. Install React DevTools browser extension
2. Open DevTools → Components tab
3. Inspect component state and props
4. Look for state management issues

### **Network Tab**
1. Open DevTools → Network tab
2. Reload page and check for failed requests
3. Look for missing CSS/JS files
4. Check API calls (if any)

### **Performance Tab**
1. Open DevTools → Performance tab
2. Record page load and interactions
3. Look for performance bottlenecks
4. Check for memory leaks

## 📊 **Test Results Interpretation**

### **Green (✅) Results**
- Feature is working correctly
- No action needed

### **Yellow (⚠️) Warnings**
- Feature might be missing or not fully implemented
- May work in some scenarios but not others
- Consider as enhancement opportunities

### **Red (❌) Failures**
- Critical issues that need immediate attention
- Feature is broken or missing
- Should be fixed before production use

## 🚀 **Automated Testing Setup**

### **Running Tests Automatically**
Add `?autotest=true` to the URL to run tests automatically:
```
http://localhost:3002/?autotest=true
```

### **Continuous Testing**
For development, you can set up automatic testing:

```javascript
// Add to browser console for continuous testing
setInterval(() => {
  const tester = new ThreatFlowTester();
  tester.runAllTests();
}, 30000); // Test every 30 seconds
```

## 📝 **Reporting Issues**

When reporting issues, include:
1. **Browser and version**
2. **Console error messages**
3. **Steps to reproduce**
4. **Expected vs actual behavior**
5. **Test results from automated scripts**

## 🎯 **Success Criteria**

A fully functional ThreatFlow should have:
- ✅ 90%+ test pass rate
- ✅ No critical JavaScript errors
- ✅ File import/export working
- ✅ Basic modeling functionality
- ✅ Responsive design
- ✅ Data persistence
- ✅ Dark mode support

## 🔄 **Next Steps**

After testing:
1. **Fix critical issues** (red failures)
2. **Address warnings** (yellow items)
3. **Enhance missing features**
4. **Optimize performance**
5. **Add more comprehensive tests**

---

**Happy Testing! 🧪✨**