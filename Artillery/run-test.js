#!/usr/bin/env node

/**
 * Interactive test runner for Artillery tests
 * Usage: node run-test.js
 */

const { execSync } = require('child_process');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const tests = {
  '0': { name: 'Smoke Test', cmd: 'npm run test:smoke', duration: '2 min', desc: 'Quick health check' },
  '1': { name: 'Load Test', cmd: 'npm run test:load', duration: '11 min', desc: 'Standard load validation' },
  '2': { name: 'Stress Test', cmd: 'npm run test:stress', duration: '10 min', desc: 'Beyond capacity testing' },
  '3': { name: 'Spike Test', cmd: 'npm run test:spike', duration: '11 min', desc: 'Sudden traffic spikes' },
  '4': { name: 'Soak Test', cmd: 'npm run test:soak', duration: '2 hours', desc: 'Long-term stability' },
  '5': { name: 'Scalability Test', cmd: 'npm run test:scalability', duration: '20 min', desc: 'Scaling efficiency' },
  '6': { name: 'Volume Test', cmd: 'npm run test:volume', duration: '20 min', desc: 'Large data volumes' },
  '7': { name: 'Capacity Test', cmd: 'npm run test:capacity', duration: '24 min', desc: 'Maximum capacity' },
  '8': { name: 'Benchmark Test', cmd: 'npm run test:benchmark', duration: '10 min', desc: 'Performance baseline' },
  '9': { name: 'Breakpoint Test', cmd: 'npm run test:breakpoint', duration: '12 min', desc: 'Breaking point ⚠️' },
  '10': { name: 'Concurrency Test', cmd: 'npm run test:concurrency', duration: '10 min', desc: 'Concurrent access' },
  '11': { name: 'Isolation Test', cmd: 'npm run test:isolation', duration: '8 min', desc: 'Component isolation' },
  '12': { name: 'Resilience Test', cmd: 'npm run test:resilience', duration: '11 min', desc: 'Failure recovery' },
  '13': { name: 'Failover Test', cmd: 'npm run test:failover', duration: '13 min', desc: 'HA failover' },
};

const suites = {
  'q': { name: 'Quick Suite', cmd: 'npm run quick', duration: '2 min', desc: 'Smoke test only' },
  's': { name: 'Standard Suite', cmd: 'npm run standard', duration: '13 min', desc: 'Smoke + Load' },
  'f': { name: 'Full Suite', cmd: 'npm run full', duration: '43 min', desc: 'Smoke + Load + Stress + Spike' },
  'c': { name: 'CI Suite', cmd: 'npm run ci', duration: '13 min', desc: 'CI/CD tests' },
};

function displayMenu() {
  console.log('\n╔════════════════════════════════════════════════════════════════╗');
  console.log('║         Artillery Load Tests - MorkuPage Carrot Shop          ║');
  console.log('╚════════════════════════════════════════════════════════════════╝\n');

  console.log('📊 INDIVIDUAL TESTS:\n');
  Object.entries(tests).forEach(([key, test]) => {
    console.log(`  ${key.padEnd(3)} - ${test.name.padEnd(20)} (${test.duration.padEnd(8)}) - ${test.desc}`);
  });

  console.log('\n🎁 TEST SUITES:\n');
  Object.entries(suites).forEach(([key, suite]) => {
    console.log(`  ${key.toUpperCase().padEnd(3)} - ${suite.name.padEnd(20)} (${suite.duration.padEnd(8)}) - ${suite.desc}`);
  });

  console.log('\n📈 SPECIAL OPTIONS:\n');
  console.log('  r  - Generate HTML report for last test');
  console.log('  b  - Create performance baseline');
  console.log('  h  - Show help / usage guide');
  console.log('  x  - Exit\n');
}

function runTest(cmd, name) {
  console.log(`\n🚀 Running: ${name}\n`);
  console.log(`Command: ${cmd}\n`);
  console.log('═══════════════════════════════════════════════════════════════\n');

  try {
    execSync(cmd, { stdio: 'inherit' });
    console.log(`\n✅ ${name} completed successfully!\n`);
  } catch (error) {
    console.log(`\n❌ ${name} failed or was interrupted.\n`);
  }
}

function showHelp() {
  console.log('\n📚 QUICK HELP:\n');
  console.log('1. Make sure MorkuPage server is running:');
  console.log('   cd ../MorkuPage && npm start\n');
  console.log('2. Select a test number from the menu\n');
  console.log('3. For detailed documentation, see:');
  console.log('   - README.md (comprehensive guide)');
  console.log('   - USAGE.md (quick reference)\n');
  console.log('For npm scripts, use: npm run <script-name>');
  console.log('Example: npm run test:load\n');
}

function askQuestion() {
  displayMenu();

  rl.question('Select test number or option: ', (answer) => {
    const choice = answer.trim().toLowerCase();

    if (choice === 'x') {
      console.log('\n👋 Goodbye!\n');
      rl.close();
      return;
    }

    if (choice === 'h') {
      showHelp();
      setTimeout(askQuestion, 100);
      return;
    }

    if (choice === 'r') {
      console.log('\n📊 To generate reports, use: npm run report:<test-name>');
      console.log('Example: npm run report:load\n');
      setTimeout(askQuestion, 2000);
      return;
    }

    if (choice === 'b') {
      runTest('npm run baseline', 'Performance Baseline');
      setTimeout(askQuestion, 100);
      return;
    }

    if (tests[choice]) {
      runTest(tests[choice].cmd, tests[choice].name);
      setTimeout(askQuestion, 100);
    } else if (suites[choice]) {
      runTest(suites[choice].cmd, suites[choice].name);
      setTimeout(askQuestion, 100);
    } else {
      console.log('\n❌ Invalid choice. Please try again.\n');
      setTimeout(askQuestion, 1000);
    }
  });
}

// Check if server is running
console.log('🔍 Checking if MorkuPage server is running...\n');
try {
  execSync('curl -s http://localhost:3000 > /dev/null 2>&1', { timeout: 3000 });
  console.log('✅ MorkuPage server is running!\n');
} catch (error) {
  console.log('⚠️  Warning: Cannot connect to http://localhost:3000');
  console.log('   Please make sure MorkuPage server is running:');
  console.log('   cd ../MorkuPage && npm start\n');
  console.log('   Press Ctrl+C to exit, or continue anyway...\n');
}

// Start interactive menu
askQuestion();

rl.on('close', () => {
  console.log('\n👋 Goodbye!\n');
  process.exit(0);
});
