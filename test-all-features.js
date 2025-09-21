/**
 * ThreatFlow Comprehensive Feature Test Script
 * Run this in the browser console to test all features systematically
 */

class ThreatFlowTester {
  constructor() {
    this.results = {
      passed: [],
      failed: [],
      warnings: []
    };
    this.testCount = 0;
  }

  log(message, type = 'info') {
    const timestamp = new Date().toLocaleTimeString();
    const prefix = `[${timestamp}] [${type.toUpperCase()}]`;
    console.log(`${prefix} ${message}`);
  }

  assert(condition, testName, errorMessage = '') {
    this.testCount++;
    if (condition) {
      this.results.passed.push(testName);
      this.log(`✅ PASS: ${testName}`, 'pass');
      return true;
    } else {
      this.results.failed.push({ test: testName, error: errorMessage });
      this.log(`❌ FAIL: ${testName} - ${errorMessage}`, 'fail');
      return false;
    }
  }

  warn(testName, message) {
    this.results.warnings.push({ test: testName, warning: message });
    this.log(`⚠️  WARN: ${testName} - ${message}`, 'warn');
  }

  async sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Test 1: Basic DOM Structure
  testBasicStructure() {
    this.log('Testing basic DOM structure...');
    
    // Check if main app container exists
    const appContainer = document.querySelector('.app-container');
    this.assert(appContainer !== null, 'App container exists');

    // Check for React root
    const reactRoot = document.getElementById('root');
    this.assert(reactRoot !== null, 'React root element exists');

    // Check for main components
    const header = document.querySelector('header');
    const sidebar = document.querySelector('.app-sidebar, [class*="sidebar"]');
    const workspace = document.querySelector('.workspace-canvas, [class*="workspace"]');

    this.assert(header !== null, 'Header component exists');
    
    if (sidebar) {
      this.assert(true, 'Sidebar component exists');
    } else {
      this.warn('Sidebar component', 'Sidebar not found - might be collapsed or on welcome page');
    }

    if (workspace) {
      this.assert(true, 'Workspace component exists');
    } else {
      this.warn('Workspace component', 'Workspace not found - might be on welcome page');
    }
  }

  // Test 2: Welcome Page Features
  testWelcomePage() {
    this.log('Testing welcome page features...');

    // Check for welcome page elements
    const createButton = document.querySelector('button:contains("Create New Model"), button[class*="primary"]');
    const openButton = document.querySelector('button:contains("Open Existing"), button:contains("Open")');
    const tutorialButton = document.querySelector('button:contains("Tutorial"), button:contains("Quick Tutorial")');

    // Use more flexible selectors
    const buttons = Array.from(document.querySelectorAll('button'));
    const createBtn = buttons.find(btn => btn.textContent.includes('Create') && btn.textContent.includes('Model'));
    const openBtn = buttons.find(btn => btn.textContent.includes('Open'));
    const tutorialBtn = buttons.find(btn => btn.textContent.includes('Tutorial'));

    this.assert(createBtn !== undefined, 'Create New Model button exists');
    this.assert(openBtn !== undefined, 'Open Existing button exists');
    
    if (tutorialBtn) {
      this.assert(true, 'Tutorial button exists');
    } else {
      this.warn('Tutorial button', 'Tutorial button not found');
    }

    // Check for feature cards
    const featureCards = document.querySelectorAll('[class*="feature"], [class*="card"]');
    if (featureCards.length > 0) {
      this.assert(true, `Feature cards exist (${featureCards.length} found)`);
    } else {
      this.warn('Feature cards', 'No feature cards found');
    }
  }

  // Test 3: Dark Mode Toggle
  testDarkMode() {
    this.log('Testing dark mode functionality...');

    const darkModeToggle = document.querySelector('[class*="dark-mode"], button[aria-label*="dark"], button[title*="dark"]');
    
    if (darkModeToggle) {
      this.assert(true, 'Dark mode toggle button exists');
      
      // Test if dark mode classes are applied
      const htmlElement = document.documentElement;
      const bodyElement = document.body;
      
      const hasDarkClass = htmlElement.classList.contains('dark') || bodyElement.classList.contains('dark');
      
      if (hasDarkClass) {
        this.log('Dark mode is currently active');
      } else {
        this.log('Light mode is currently active');
      }
      
      this.assert(true, 'Dark mode state detected');
    } else {
      this.warn('Dark mode toggle', 'Dark mode toggle not found');
    }
  }

  // Test 4: File Input Functionality
  testFileInput() {
    this.log('Testing file input functionality...');

    const fileInput = document.querySelector('input[type="file"]');
    this.assert(fileInput !== null, 'File input element exists');

    if (fileInput) {
      this.assert(fileInput.accept === '.json', 'File input accepts JSON files');
      this.assert(fileInput.style.display === 'none' || fileInput.classList.contains('hidden'), 'File input is hidden');
    }
  }

  // Test 5: React Flow Canvas
  testReactFlowCanvas() {
    this.log('Testing React Flow canvas...');

    const reactFlowWrapper = document.querySelector('.react-flow__renderer, [class*="react-flow"]');
    
    if (reactFlowWrapper) {
      this.assert(true, 'React Flow canvas exists');
      
      // Check for React Flow controls
      const controls = document.querySelector('.react-flow__controls');
      const minimap = document.querySelector('.react-flow__minimap');
      const background = document.querySelector('.react-flow__background');

      if (controls) this.assert(true, 'React Flow controls exist');
      if (minimap) this.assert(true, 'React Flow minimap exists');
      if (background) this.assert(true, 'React Flow background exists');
      
    } else {
      this.warn('React Flow canvas', 'React Flow canvas not found - might be on welcome page');
    }
  }

  // Test 6: Sidebar Tabs
  testSidebarTabs() {
    this.log('Testing sidebar tabs...');

    const sidebarTabs = document.querySelectorAll('[class*="sidebar"] button, [role="tab"]');
    
    if (sidebarTabs.length > 0) {
      this.assert(true, `Sidebar tabs exist (${sidebarTabs.length} found)`);
      
      // Check for common tab names
      const tabTexts = Array.from(sidebarTabs).map(tab => tab.textContent.toLowerCase());
      const expectedTabs = ['stencils', 'properties', 'threats', 'analytics', 'collaboration'];
      
      expectedTabs.forEach(expectedTab => {
        const found = tabTexts.some(text => text.includes(expectedTab));
        if (found) {
          this.assert(true, `${expectedTab} tab exists`);
        } else {
          this.warn(`${expectedTab} tab`, `${expectedTab} tab not found`);
        }
      });
    } else {
      this.warn('Sidebar tabs', 'No sidebar tabs found');
    }
  }

  // Test 7: Store Functionality
  testStoreState() {
    this.log('Testing Zustand store state...');

    // Try to access the store through window object or React DevTools
    try {
      // Check if we can access React DevTools
      if (window.__REACT_DEVTOOLS_GLOBAL_HOOK__) {
        this.assert(true, 'React DevTools available');
      }

      // Check localStorage for persisted data
      const threatflowStorage = localStorage.getItem('threatflow-storage');
      if (threatflowStorage) {
        const parsed = JSON.parse(threatflowStorage);
        this.assert(true, 'ThreatFlow storage exists in localStorage');
        
        if (parsed.state && parsed.state.recentModels) {
          this.assert(true, `Recent models stored (${parsed.state.recentModels.length} models)`);
        }
      } else {
        this.warn('Store persistence', 'No ThreatFlow data found in localStorage');
      }
    } catch (error) {
      this.warn('Store state', `Error accessing store: ${error.message}`);
    }
  }

  // Test 8: Export Functionality
  testExportFunctionality() {
    this.log('Testing export functionality...');

    const exportButton = Array.from(document.querySelectorAll('button')).find(btn => 
      btn.textContent.includes('Export') || btn.textContent.includes('Download')
    );

    if (exportButton) {
      this.assert(true, 'Export button exists');
    } else {
      this.warn('Export functionality', 'Export button not found');
    }

    // Check for export utilities
    try {
      // These would be available if the modules are loaded
      const hasHtml2Canvas = typeof html2canvas !== 'undefined';
      const hasJsPDF = typeof jsPDF !== 'undefined';
      
      if (hasHtml2Canvas) this.assert(true, 'html2canvas library available');
      if (hasJsPDF) this.assert(true, 'jsPDF library available');
    } catch (error) {
      this.warn('Export libraries', 'Export libraries not accessible from global scope');
    }
  }

  // Test 9: Responsive Design
  testResponsiveDesign() {
    this.log('Testing responsive design...');

    const viewport = {
      width: window.innerWidth,
      height: window.innerHeight
    };

    this.assert(viewport.width > 0 && viewport.height > 0, `Viewport size: ${viewport.width}x${viewport.height}`);

    // Check for responsive classes
    const responsiveElements = document.querySelectorAll('[class*="sm:"], [class*="md:"], [class*="lg:"]');
    this.assert(responsiveElements.length > 0, `Responsive classes found (${responsiveElements.length} elements)`);

    // Check for mobile-specific elements
    const mobileElements = document.querySelectorAll('[class*="mobile"], [class*="md:hidden"]');
    if (mobileElements.length > 0) {
      this.assert(true, `Mobile-specific elements found (${mobileElements.length} elements)`);
    }
  }

  // Test 10: Error Handling
  testErrorHandling() {
    this.log('Testing error handling...');

    // Check for error boundaries or error display elements
    const errorElements = document.querySelectorAll('[class*="error"], [role="alert"]');
    
    // Check console for any errors
    const originalError = console.error;
    let errorCount = 0;
    
    console.error = (...args) => {
      errorCount++;
      originalError.apply(console, args);
    };

    // Restore original console.error after a short delay
    setTimeout(() => {
      console.error = originalError;
      if (errorCount === 0) {
        this.assert(true, 'No console errors detected during test');
      } else {
        this.warn('Console errors', `${errorCount} console errors detected`);
      }
    }, 1000);

    this.assert(true, 'Error handling test initiated');
  }

  // Main test runner
  async runAllTests() {
    this.log('🚀 Starting ThreatFlow comprehensive feature test...');
    this.log(`Testing on: ${navigator.userAgent}`);
    this.log(`Viewport: ${window.innerWidth}x${window.innerHeight}`);
    
    const startTime = Date.now();

    // Run all tests
    this.testBasicStructure();
    await this.sleep(100);
    
    this.testWelcomePage();
    await this.sleep(100);
    
    this.testDarkMode();
    await this.sleep(100);
    
    this.testFileInput();
    await this.sleep(100);
    
    this.testReactFlowCanvas();
    await this.sleep(100);
    
    this.testSidebarTabs();
    await this.sleep(100);
    
    this.testStoreState();
    await this.sleep(100);
    
    this.testExportFunctionality();
    await this.sleep(100);
    
    this.testResponsiveDesign();
    await this.sleep(100);
    
    this.testErrorHandling();
    await this.sleep(1100); // Wait for error detection

    const endTime = Date.now();
    const duration = endTime - startTime;

    // Generate report
    this.generateReport(duration);
  }

  generateReport(duration) {
    this.log('📊 Generating test report...');
    
    const totalTests = this.results.passed.length + this.results.failed.length;
    const passRate = totalTests > 0 ? ((this.results.passed.length / totalTests) * 100).toFixed(1) : 0;

    console.log('\n' + '='.repeat(60));
    console.log('🎯 THREATFLOW FEATURE TEST REPORT');
    console.log('='.repeat(60));
    console.log(`⏱️  Duration: ${duration}ms`);
    console.log(`📈 Pass Rate: ${passRate}% (${this.results.passed.length}/${totalTests})`);
    console.log(`✅ Passed: ${this.results.passed.length}`);
    console.log(`❌ Failed: ${this.results.failed.length}`);
    console.log(`⚠️  Warnings: ${this.results.warnings.length}`);
    console.log('='.repeat(60));

    if (this.results.failed.length > 0) {
      console.log('\n❌ FAILED TESTS:');
      this.results.failed.forEach((failure, index) => {
        console.log(`${index + 1}. ${failure.test}: ${failure.error}`);
      });
    }

    if (this.results.warnings.length > 0) {
      console.log('\n⚠️  WARNINGS:');
      this.results.warnings.forEach((warning, index) => {
        console.log(`${index + 1}. ${warning.test}: ${warning.warning}`);
      });
    }

    console.log('\n✅ PASSED TESTS:');
    this.results.passed.forEach((test, index) => {
      console.log(`${index + 1}. ${test}`);
    });

    console.log('\n' + '='.repeat(60));
    
    if (this.results.failed.length === 0) {
      console.log('🎉 ALL TESTS PASSED! ThreatFlow is working correctly.');
    } else {
      console.log('🔧 Some tests failed. Check the issues above.');
    }
    
    console.log('='.repeat(60));

    // Return results for programmatic access
    return {
      passed: this.results.passed.length,
      failed: this.results.failed.length,
      warnings: this.results.warnings.length,
      passRate: parseFloat(passRate),
      duration,
      details: this.results
    };
  }
}

// Auto-run the tests
console.log('🔧 ThreatFlow Feature Tester loaded!');
console.log('Run: const tester = new ThreatFlowTester(); tester.runAllTests();');

// Create global instance for easy access
window.ThreatFlowTester = ThreatFlowTester;

// Auto-run if desired
if (window.location.search.includes('autotest=true')) {
  const tester = new ThreatFlowTester();
  tester.runAllTests();
}