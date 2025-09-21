/**
 * ThreatFlow File Import Debug Script
 * Specifically tests and debugs the file import functionality
 */

class FileImportDebugger {
  constructor() {
    this.originalConsoleLog = console.log;
    this.originalConsoleError = console.error;
    this.logs = [];
  }

  log(message, type = 'info') {
    const timestamp = new Date().toLocaleTimeString();
    const logEntry = `[${timestamp}] [${type.toUpperCase()}] ${message}`;
    this.logs.push(logEntry);
    this.originalConsoleLog(logEntry);
  }

  // Test 1: Check if file input exists and is properly configured
  testFileInputSetup() {
    this.log('🔍 Testing file input setup...');
    
    const fileInput = document.querySelector('input[type="file"]');
    
    if (!fileInput) {
      this.log('❌ File input element not found!', 'error');
      return false;
    }
    
    this.log('✅ File input element found');
    this.log(`   - Accept attribute: ${fileInput.accept}`);
    this.log(`   - Hidden: ${fileInput.style.display === 'none' || fileInput.classList.contains('hidden')}`);
    this.log(`   - ID: ${fileInput.id || 'none'}`);
    this.log(`   - Class: ${fileInput.className}`);
    
    // Check if it has event listeners
    const hasChangeListener = fileInput.onchange !== null;
    this.log(`   - Has change listener: ${hasChangeListener}`);
    
    return true;
  }

  // Test 2: Check if Open Existing button exists and works
  testOpenExistingButton() {
    this.log('🔍 Testing Open Existing button...');
    
    const buttons = Array.from(document.querySelectorAll('button'));
    const openButton = buttons.find(btn => 
      btn.textContent.includes('Open Existing') || 
      btn.textContent.includes('Open') && !btn.textContent.includes('Create')
    );
    
    if (!openButton) {
      this.log('❌ Open Existing button not found!', 'error');
      return false;
    }
    
    this.log('✅ Open Existing button found');
    this.log(`   - Text: "${openButton.textContent.trim()}"`);
    this.log(`   - Disabled: ${openButton.disabled}`);
    this.log(`   - Class: ${openButton.className}`);
    
    return openButton;
  }

  // Test 3: Simulate file selection
  async simulateFileImport() {
    this.log('🔍 Simulating file import...');
    
    const fileInput = document.querySelector('input[type="file"]');
    if (!fileInput) {
      this.log('❌ Cannot simulate - file input not found', 'error');
      return;
    }

    // Create a mock file with the sample data
    const sampleData = {
      "id": "test-model-001",
      "name": "Test Threat Model",
      "description": "A test threat model for debugging",
      "version": "1.0.0",
      "elements": [],
      "flows": [],
      "threats": [],
      "controls": [],
      "boundaries": [],
      "metadata": {
        "createdAt": new Date().toISOString(),
        "updatedAt": new Date().toISOString(),
        "tags": [],
        "classification": "internal"
      },
      "assumptions": [],
      "outOfScope": []
    };

    const jsonString = JSON.stringify(sampleData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const file = new File([blob], 'test-model.json', { type: 'application/json' });

    // Create a mock FileList
    const fileList = {
      0: file,
      length: 1,
      item: (index) => index === 0 ? file : null
    };

    // Set up event monitoring
    let eventFired = false;
    const originalAddEventListener = fileInput.addEventListener;
    
    // Monitor for change events
    fileInput.addEventListener('change', (event) => {
      eventFired = true;
      this.log('✅ File input change event fired');
      this.log(`   - Files selected: ${event.target.files.length}`);
      if (event.target.files.length > 0) {
        this.log(`   - File name: ${event.target.files[0].name}`);
        this.log(`   - File size: ${event.target.files[0].size} bytes`);
        this.log(`   - File type: ${event.target.files[0].type}`);
      }
    });

    // Simulate file selection
    Object.defineProperty(fileInput, 'files', {
      value: fileList,
      writable: false
    });

    // Trigger change event
    const changeEvent = new Event('change', { bubbles: true });
    fileInput.dispatchEvent(changeEvent);

    // Wait a bit for async operations
    await new Promise(resolve => setTimeout(resolve, 100));

    if (!eventFired) {
      this.log('❌ File input change event did not fire', 'error');
    }

    return eventFired;
  }

  // Test 4: Check React store state
  testStoreState() {
    this.log('🔍 Testing store state...');
    
    try {
      // Try to access localStorage
      const storageData = localStorage.getItem('threatflow-storage');
      if (storageData) {
        const parsed = JSON.parse(storageData);
        this.log('✅ Store data found in localStorage');
        this.log(`   - Recent models: ${parsed.state?.recentModels?.length || 0}`);
        this.log(`   - Current model: ${parsed.state?.currentModel ? 'exists' : 'none'}`);
      } else {
        this.log('⚠️  No store data in localStorage', 'warn');
      }
    } catch (error) {
      this.log(`❌ Error accessing store: ${error.message}`, 'error');
    }
  }

  // Test 5: Check for JavaScript errors
  monitorErrors() {
    this.log('🔍 Starting error monitoring...');
    
    const errors = [];
    
    // Override console.error to catch errors
    console.error = (...args) => {
      errors.push(args.join(' '));
      this.originalConsoleError.apply(console, args);
    };

    // Listen for unhandled errors
    window.addEventListener('error', (event) => {
      errors.push(`Unhandled error: ${event.message} at ${event.filename}:${event.lineno}`);
    });

    // Listen for unhandled promise rejections
    window.addEventListener('unhandledrejection', (event) => {
      errors.push(`Unhandled promise rejection: ${event.reason}`);
    });

    // Return error checker function
    return () => {
      if (errors.length > 0) {
        this.log(`❌ ${errors.length} errors detected:`, 'error');
        errors.forEach((error, index) => {
          this.log(`   ${index + 1}. ${error}`, 'error');
        });
      } else {
        this.log('✅ No errors detected');
      }
      return errors;
    };
  }

  // Test 6: Check network requests
  monitorNetworkRequests() {
    this.log('🔍 Starting network request monitoring...');
    
    const requests = [];
    
    // Override fetch
    const originalFetch = window.fetch;
    window.fetch = async (...args) => {
      requests.push({ type: 'fetch', url: args[0], timestamp: Date.now() });
      return originalFetch.apply(window, args);
    };

    // Override XMLHttpRequest
    const originalXHR = window.XMLHttpRequest;
    window.XMLHttpRequest = function() {
      const xhr = new originalXHR();
      const originalOpen = xhr.open;
      xhr.open = function(method, url) {
        requests.push({ type: 'xhr', method, url, timestamp: Date.now() });
        return originalOpen.apply(this, arguments);
      };
      return xhr;
    };

    return () => {
      this.log(`📡 Network requests: ${requests.length}`);
      requests.forEach((req, index) => {
        this.log(`   ${index + 1}. ${req.type.toUpperCase()} ${req.method || 'GET'} ${req.url}`);
      });
      return requests;
    };
  }

  // Main debug runner
  async runDebugTests() {
    this.log('🚀 Starting ThreatFlow file import debug session...');
    this.log(`Browser: ${navigator.userAgent}`);
    this.log(`URL: ${window.location.href}`);
    
    const errorChecker = this.monitorErrors();
    const networkChecker = this.monitorNetworkRequests();
    
    // Run tests
    const fileInputOk = this.testFileInputSetup();
    const openButton = this.testOpenExistingButton();
    
    if (fileInputOk && openButton) {
      this.log('🎯 Attempting to trigger file import...');
      
      // Click the open button
      openButton.click();
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // Try to simulate file selection
      await this.simulateFileImport();
    }
    
    this.testStoreState();
    
    // Wait a bit for any async operations
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check for errors and network requests
    const errors = errorChecker();
    const requests = networkChecker();
    
    this.generateDebugReport(errors, requests);
  }

  generateDebugReport(errors, requests) {
    this.log('📊 Generating debug report...');
    
    console.log('\n' + '='.repeat(60));
    console.log('🔧 THREATFLOW FILE IMPORT DEBUG REPORT');
    console.log('='.repeat(60));
    
    console.log('\n📋 FULL LOG:');
    this.logs.forEach(log => console.log(log));
    
    if (errors.length > 0) {
      console.log('\n❌ ERRORS DETECTED:');
      errors.forEach((error, index) => {
        console.log(`${index + 1}. ${error}`);
      });
    }
    
    if (requests.length > 0) {
      console.log('\n📡 NETWORK REQUESTS:');
      requests.forEach((req, index) => {
        console.log(`${index + 1}. ${req.type.toUpperCase()} ${req.method || 'GET'} ${req.url}`);
      });
    }
    
    console.log('\n🎯 RECOMMENDATIONS:');
    
    if (!document.querySelector('input[type="file"]')) {
      console.log('• File input element is missing - check App.tsx');
    }
    
    if (errors.length > 0) {
      console.log('• Fix JavaScript errors listed above');
    }
    
    const openButton = Array.from(document.querySelectorAll('button')).find(btn => 
      btn.textContent.includes('Open')
    );
    
    if (!openButton) {
      console.log('• Open button is missing - check WelcomePage.tsx');
    }
    
    console.log('• Check browser console for additional debug output when clicking "Open Existing"');
    console.log('• Verify the sample-threat-model.json file exists and is valid');
    console.log('• Test with browser developer tools Network tab open');
    
    console.log('\n' + '='.repeat(60));
  }
}

// Auto-run the debugger
console.log('🔧 ThreatFlow File Import Debugger loaded!');
console.log('Run: const debugger = new FileImportDebugger(); debugger.runDebugTests();');

// Create global instance
window.FileImportDebugger = FileImportDebugger;

// Auto-run if desired
if (window.location.search.includes('debug=true')) {
  const debugger = new FileImportDebugger();
  debugger.runDebugTests();
}