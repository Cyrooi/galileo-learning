/**
 * Galileo GDS Web App - Automated Test Suite
 * Tests all 25+ Galileo commands in the interactive terminal
 */

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const TEST_URL = 'http://localhost:8001'; // Using port 8001 to avoid conflicts
const RESULTS_FILE = path.join(__dirname, 'test-results.json');

const COMMAND_CATEGORIES = {
  availability: [
    { cmd: 'AV/LON-NYC/15DEC', desc: 'Basic availability search' },
    { cmd: 'AV/LHR-JFK/15DEC/A-BA/C-C', desc: 'Availability with airline/class filter' },
    { cmd: 'AV/DXB-SYD/20DEC/D-15DEC', desc: 'Availability with date range' },
  ],
  fares: [
    { cmd: 'FQ/LON-NYC', desc: 'Fare quote for city pair' },
    { cmd: 'FD', desc: 'Fare display for last search' },
    { cmd: 'FR/YRTEE', desc: 'Fare rules for fare basis' },
    { cmd: 'FP', desc: 'Fare pricing for PNR' },
  ],
  pnr: [
    { cmd: 'NM/SMITH/JOHN MR', desc: 'Add name to PNR' },
    { cmd: 'NM/SMITH/JANE MRS', desc: 'Add second name' },
    { cmd: 'AP/LON1234567', desc: 'Add phone to PNR' },
    { cmd: 'TK/TL-10DEC/1700', desc: 'Add ticketing time limit' },
    { cmd: 'RF/JOHN SMITH', desc: 'Add received from' },
    { cmd: 'SS/1/Y', desc: 'Sell segment 1' },
    { cmd: 'ET', desc: 'End transaction' },
    { cmd: '*R', desc: 'Redisplay PNR' },
  ],
  ticketing: [
    { cmd: 'TKT/ET', desc: 'Issue e-ticket' },
    { cmd: 'TVT/TKT', desc: 'Void ticket' },
    { cmd: 'TRF/TKT', desc: 'Refund ticket' },
  ],
  queue: [
    { cmd: 'QT', desc: 'Queue count' },
    { cmd: 'QN/0', desc: 'Move to queue 0' },
    { cmd: 'QE/1', desc: 'Place PNR on queue 1' },
    { cmd: 'QR', desc: 'Remove from queue' },
  ],
  hotel: [
    { cmd: 'HA/LON/15DEC/3', desc: 'Hotel availability' },
    { cmd: 'HS/1/DBL/STD', desc: 'Hotel sell' },
  ],
  car: [
    { cmd: 'CA/LON/15DEC-1000/18DEC-1000', desc: 'Car availability' },
    { cmd: 'CS/1/FCAR/STD', desc: 'Car sell' },
  ],
  codes: [
    { cmd: 'DN/BA', desc: 'Decode airline code' },
    { cmd: 'EM/AMERICAN', desc: 'Encode airline name' },
    { cmd: 'DN/LON', desc: 'Decode city code' },
  ],
  security: [
    { cmd: 'SI/JOHN/AGENT123', desc: 'Sign in agent' },
    { cmd: 'SO', desc: 'Sign out agent' },
  ],
  system: [
    { cmd: 'HELP', desc: 'Help command' },
    { cmd: '*V', desc: 'Version info' },
    { cmd: '*T', desc: 'Time/date' },
    { cmd: '*C', desc: 'Clear screen' },
    { cmd: 'CL', desc: 'Clear screen (alt)' },
  ],
};

async function waitForTerminalReady(page) {
  // Wait for terminal to be interactive
  await page.waitForSelector('#terminal-input:not([disabled])', { timeout: 10000 });
}

async function sendCommand(page, command) {
  const input = await page.$('#terminal-input');
  await input.fill(command);
  await page.keyboard.press('Enter');
  // Wait for response to appear
  await page.waitForTimeout(500);
}

async function getTerminalOutput(page) {
  return await page.evaluate(() => {
    const output = document.querySelector('#terminal-output');
    return output ? output.innerText : '';
  });
}

async function clearTerminal(page) {
  await sendCommand(page, 'CL');
  await page.waitForTimeout(300);
}

async function runCategoryTests(page, categoryName, commands) {
  const results = [];

  console.log(`\n📋 Testing ${categoryName.toUpperCase()} commands...`);

  for (const { cmd, desc } of commands) {
    try {
      await clearTerminal(page);
      await sendCommand(page, cmd);
      const output = await getTerminalOutput(page);

      const success = output.length > 0 && !output.toLowerCase().includes('error') && !output.toLowerCase().includes('invalid');

      results.push({
        command: cmd,
        description: desc,
        success,
        outputLength: output.length,
        outputPreview: output.substring(0, 200),
      });

      const status = success ? '✅' : '❌';
      console.log(`  ${status} ${cmd} - ${desc}`);

      if (!success) {
        console.log(`     Output: ${output.substring(0, 100)}...`);
      }
    } catch (error) {
      results.push({
        command: cmd,
        description: desc,
        success: false,
        error: error.message,
      });
      console.log(`  ❌ ${cmd} - ERROR: ${error.message}`);
    }
  }

  return results;
}

async function runScenarioTests(page) {
  console.log('\n🎮 Testing Guided Demo Scenarios...');

  const scenarioResults = [];
  const scenarios = ['roundtrip', 'multicity', 'family', 'package', 'schedule'];

  for (const scenario of scenarios) {
    try {
      await clearTerminal(page);

      // Click the scenario button
      const button = await page.$(`button[data-scenario="${scenario}"]`);
      if (button) {
        await button.click();
        await page.waitForTimeout(3000); // Wait for demo to run

        const output = await getTerminalOutput(page);
        const success = output.length > 100; // Demo should produce substantial output

        scenarioResults.push({
          scenario,
          success,
          outputLength: output.length,
        });

        console.log(`  ${success ? '✅' : '❌'} ${scenario} demo`);
      } else {
        scenarioResults.push({
          scenario,
          success: false,
          error: 'Button not found',
        });
        console.log(`  ❌ ${scenario} demo - Button not found`);
      }
    } catch (error) {
      scenarioResults.push({
        scenario,
        success: false,
        error: error.message,
      });
      console.log(`  ❌ ${scenario} demo - ERROR: ${error.message}`);
    }
  }

  return scenarioResults;
}

async function testKeyboardShortcuts(page) {
  console.log('\n⌨️  Testing Keyboard Shortcuts...');

  const results = [];

  // Test Ctrl+K focus
  try {
    await page.keyboard.down('Control');
    await page.keyboard.press('KeyK');
    await page.keyboard.up('Control');
    await page.waitForTimeout(200);

    const focused = await page.evaluate(() => document.activeElement.id === 'terminal-input');
    results.push({ shortcut: 'Ctrl+K', success: focused });
    console.log(`  ${focused ? '✅' : '❌'} Ctrl+K focus terminal`);
  } catch (error) {
    results.push({ shortcut: 'Ctrl+K', success: false, error: error.message });
  }

  // Test Escape key
  try {
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    results.push({ shortcut: 'Escape', success: true });
    console.log(`  ✅ Escape key`);
  } catch (error) {
    results.push({ shortcut: 'Escape', success: false, error: error.message });
  }

  return results;
}

async function testPWASupport(page) {
  console.log('\n📱 Testing PWA Support...');

  const results = [];

  // Check manifest
  try {
    const manifestLink = await page.locator('link[rel="manifest"]').count();
    results.push({ feature: 'manifest.json', success: manifestLink > 0 });
    console.log(`  ${manifestLink > 0 ? '✅' : '❌'} manifest.json linked`);
  } catch (error) {
    results.push({ feature: 'manifest.json', success: false });
  }

  // Check service worker
  try {
    const swRegistered = await page.evaluate(async () => {
      const reg = await navigator.serviceWorker.getRegistration();
      return !!reg;
    });
    results.push({ feature: 'Service Worker', success: swRegistered });
    console.log(`  ${swRegistered ? '✅' : '❌'} Service Worker registered`);
  } catch (error) {
    results.push({ feature: 'Service Worker', success: false });
  }

  // Check theme color
  try {
    const themeColor = await page.locator('meta[name="theme-color"]').count();
    results.push({ feature: 'Theme Color', success: themeColor > 0 });
    console.log(`  ${themeColor > 0 ? '✅' : '❌'} Theme color meta tag`);
  } catch (error) {
    results.push({ feature: 'Theme Color', success: false });
  }

  return results;
}

async function main() {
  console.log('🚀 Starting Galileo GDS Web App Test Suite');
  console.log('============================================');

  // Start browser
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  // Capture console errors
  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.log(`  ⚠️  Console error: ${msg.text()}`);
    }
  });

  page.on('pageerror', error => {
    console.log(`  ⚠️  Page error: ${error.message}`);
  });

  try {
    // Navigate to app
    console.log(`\n🌐 Loading ${TEST_URL}...`);
    await page.goto(TEST_URL, { waitUntil: 'networkidle', timeout: 30000 });

    // Wait for terminal to be ready
    await waitForTerminalReady(page);
    console.log('✅ Terminal ready');

    const allResults = {
      timestamp: new Date().toISOString(),
      url: TEST_URL,
      categories: {},
      scenarios: [],
      shortcuts: [],
      pwa: [],
      summary: { total: 0, passed: 0, failed: 0 },
    };

    // Test each command category
    for (const [category, commands] of Object.entries(COMMAND_CATEGORIES)) {
      const results = await runCategoryTests(page, category, commands);
      allResults.categories[category] = results;
      allResults.summary.total += results.length;
      allResults.summary.passed += results.filter(r => r.success).length;
      allResults.summary.failed += results.filter(r => !r.success).length;
    }

    // Test demo scenarios
    const scenarioResults = await runScenarioTests(page);
    allResults.scenarios = scenarioResults;
    allResults.summary.total += scenarioResults.length;
    allResults.summary.passed += scenarioResults.filter(r => r.success).length;
    allResults.summary.failed += scenarioResults.filter(r => !r.success).length;

    // Test keyboard shortcuts
    const shortcutResults = await testKeyboardShortcuts(page);
    allResults.shortcuts = shortcutResults;
    allResults.summary.total += shortcutResults.length;
    allResults.summary.passed += shortcutResults.filter(r => r.success).length;
    allResults.summary.failed += shortcutResults.filter(r => !r.success).length;

    // Test PWA support
    const pwaResults = await testPWASupport(page);
    allResults.pwa = pwaResults;
    allResults.summary.total += pwaResults.length;
    allResults.summary.passed += pwaResults.filter(r => r.success).length;
    allResults.summary.failed += pwaResults.filter(r => !r.success).length;

    // Save results
    fs.writeFileSync(RESULTS_FILE, JSON.stringify(allResults, null, 2));

    // Print summary
    console.log('\n============================================');
    console.log('📊 TEST SUMMARY');
    console.log('============================================');
    console.log(`Total Tests: ${allResults.summary.total}`);
    console.log(`✅ Passed: ${allResults.summary.passed}`);
    console.log(`❌ Failed: ${allResults.summary.failed}`);
    console.log(`Success Rate: ${((allResults.summary.passed / allResults.summary.total) * 100).toFixed(1)}%`);
    console.log(`\n📄 Results saved to: ${RESULTS_FILE}`);

    if (allResults.summary.failed > 0) {
      console.log('\n⚠️  Some tests failed. Check results for details.');
      process.exit(1);
    } else {
      console.log('\n🎉 All tests passed!');
      process.exit(0);
    }

  } catch (error) {
    console.error('\n❌ Test suite failed:', error.message);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

main();