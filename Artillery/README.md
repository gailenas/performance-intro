# Artillery Load Tests - MorkuPage Carrot Shop

Comprehensive load testing suite for the MorkuPage Carrot Shop application using Artillery.io.

## Table of Contents

- [Overview](#overview)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Test Types](#test-types)
- [Test Files](#test-files)
- [Running Tests](#running-tests)
- [Analyzing Results](#analyzing-results)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

---

## Overview

This directory contains 14 different Artillery load test configurations, each designed to test specific aspects of system performance and reliability. The tests range from basic smoke tests to advanced resilience and failover testing.

### What is Load Testing?

Load testing evaluates how a system performs under expected and peak load conditions. It helps identify:
- Performance bottlenecks
- Maximum capacity
- Stability issues
- Resource utilization patterns
- Recovery behavior

---

## Prerequisites

### Required Software

1. **Node.js** (v14 or higher)
   ```bash
   node --version
   ```

2. **Artillery.io** (v2.0 or higher)
   ```bash
   npm install -g artillery
   artillery --version
   ```

3. **MorkuPage Application** (running on port 3000)
   ```bash
   cd ../MorkuPage
   npm install
   npm start
   ```

### Optional Tools

- **htop** or **top** - Monitor system resources
- **Nginx** or **HAProxy** - For failover testing
- **stress-ng** - For resilience testing

---

## Quick Start

### 1. Install Artillery (if not already installed)

```bash
npm install -g artillery
```

### 2. Start the MorkuPage Server

```bash
cd ../MorkuPage
npm start
```

Server should be running at `http://localhost:3000`

### 3. Run Your First Test (Smoke Test)

```bash
artillery run 00-smoke-testing.yml
```

### 4. View Results

Artillery will display results in your terminal, including:
- Request rate (requests/second)
- Response times (min, max, median, p95, p99)
- Error rate
- HTTP status codes

### 5. Generate HTML Report

```bash
artillery run 00-smoke-testing.yml --output report.json
artillery report report.json
```

This will create an `report.json.html` file you can open in your browser.

---

## Test Types

### 1. **Smoke Testing** (00-smoke-testing.yml)
- **Purpose**: Quick validation that basic functionality works
- **Duration**: ~2 minutes
- **Load**: 2 users/second
- **When to use**: After deployment, before other tests, in CI/CD pipeline
- **Success criteria**: Zero errors, all endpoints return 200

### 2. **Load Testing** (01-load-testing.yml)
- **Purpose**: Verify system handles expected production load
- **Duration**: ~11 minutes
- **Load**: Ramps 5 → 50 users/second
- **When to use**: Regular performance validation, baseline establishment
- **Success criteria**: <1% errors, p95 <500ms, p99 <1000ms

### 3. **Stress Testing** (02-stress-testing.yml)
- **Purpose**: Push system beyond normal capacity to find breaking point
- **Duration**: ~10 minutes
- **Load**: Ramps 20 → 500 users/second
- **When to use**: Capacity planning, understand failure modes
- **Success criteria**: Graceful degradation, recovery after stress

### 4. **Spike Testing** (03-spike-testing.yml)
- **Purpose**: Test sudden extreme load increases (viral traffic, flash sales)
- **Duration**: ~11 minutes
- **Load**: Multiple spikes from 10 → 1000 users/second
- **When to use**: Before major marketing events, flash sales
- **Success criteria**: System stays available, quick recovery

### 5. **Soak/Endurance Testing** (04-soak-endurance-testing.yml)
- **Purpose**: Verify stability over extended periods
- **Duration**: 2 hours (configurable to 24-72 hours)
- **Load**: Sustained 30 users/second
- **When to use**: Detect memory leaks, resource exhaustion
- **Success criteria**: No degradation over time, stable metrics

### 6. **Scalability Testing** (05-scalability-testing.yml)
- **Purpose**: Measure scaling efficiency with different loads
- **Duration**: ~20 minutes
- **Load**: Steps from 10 → 500 users/second
- **When to use**: Evaluate horizontal/vertical scaling
- **Success criteria**: Linear performance scaling

### 7. **Volume Testing** (06-volume-testing.yml)
- **Purpose**: Test with large data volumes
- **Duration**: ~20 minutes
- **Load**: 25 → 75 users/second with data focus
- **When to use**: Database performance testing
- **Success criteria**: Queries stay fast with large datasets

### 8. **Capacity Testing** (07-capacity-testing.yml)
- **Purpose**: Determine maximum capacity before degradation
- **Duration**: ~24 minutes
- **Load**: Incremental steps 10 → 300 users/second
- **When to use**: Capacity planning, SLA definition
- **Success criteria**: Identify exact capacity threshold

### 9. **Benchmark Testing** (08-benchmark-testing.yml)
- **Purpose**: Establish performance baselines for comparison
- **Duration**: ~10 minutes
- **Load**: Three levels: 20, 50, 100 users/second
- **When to use**: Before/after optimizations, regression detection
- **Success criteria**: Consistent, repeatable results

### 10. **Breakpoint Testing** (09-breakpoint-testing.yml)
- **Purpose**: Find exact point where system breaks
- **Duration**: ~12 minutes
- **Load**: Aggressive ramp 50 → 10,000 users/second
- **When to use**: Understand absolute limits
- **Success criteria**: Document failure threshold and behavior
- **⚠️ WARNING**: Designed to break the system - test environment only!

### 11. **Concurrency Testing** (10-concurrency-testing.yml)
- **Purpose**: Test simultaneous access to same resources
- **Duration**: ~10 minutes
- **Load**: 100 → 500 simultaneous users
- **When to use**: Test race conditions, deadlocks, thread safety
- **Success criteria**: No data corruption, no deadlocks

### 12. **Isolation Testing** (11-isolation-testing.yml)
- **Purpose**: Test individual components separately
- **Duration**: ~8 minutes per environment
- **Load**: Varies by component (50-500 users/second)
- **When to use**: Identify component-specific bottlenecks
- **Success criteria**: Understand individual component performance
- **Usage**: Run with `-e <environment>` flag

### 13. **Resilience Testing** (12-resilience-testing.yml)
- **Purpose**: Test recovery from failures
- **Duration**: ~11 minutes
- **Load**: Sustained 30 users/second
- **When to use**: Validate failure recovery mechanisms
- **Success criteria**: Quick recovery, graceful degradation
- **Note**: Requires manual intervention (restart server, etc.)

### 14. **Failover Testing** (13-failover-testing.yml)
- **Purpose**: Test automatic failover to backup systems
- **Duration**: ~13 minutes
- **Load**: Sustained 40 users/second
- **When to use**: Validate high availability setup
- **Success criteria**: <30s failover, minimal errors
- **Requirements**: Load balancer + multiple server instances

---

## Test Files

```
Artillery/
├── README.md                           # This file
├── 00-smoke-testing.yml               # Quick health check
├── 01-load-testing.yml                # Normal load validation
├── 02-stress-testing.yml              # Beyond capacity testing
├── 03-spike-testing.yml               # Sudden load spikes
├── 04-soak-endurance-testing.yml      # Long-duration stability
├── 05-scalability-testing.yml         # Scaling efficiency
├── 06-volume-testing.yml              # Large data volumes
├── 07-capacity-testing.yml            # Maximum capacity
├── 08-benchmark-testing.yml           # Performance baselines
├── 09-breakpoint-testing.yml          # Breaking point
├── 10-concurrency-testing.yml         # Concurrent access
├── 11-isolation-testing.yml           # Individual components
├── 12-resilience-testing.yml          # Failure recovery
└── 13-failover-testing.yml            # HA failover
```

---

## Running Tests

### Basic Execution

```bash
# Run a test
artillery run <test-file>.yml

# Examples:
artillery run 00-smoke-testing.yml
artillery run 01-load-testing.yml
```

### Generate Reports

```bash
# Generate JSON output
artillery run 01-load-testing.yml --output results.json

# Convert to HTML report
artillery report results.json

# All in one (generates HTML automatically)
artillery run 01-load-testing.yml --output results.json && artillery report results.json
```

### Quiet Mode (Less Verbose)

```bash
artillery run 00-smoke-testing.yml --quiet
```

### Environment-Specific Tests

Some tests support multiple environments:

```bash
# Isolation testing - run specific component test
artillery run 11-isolation-testing.yml -e homepage
artillery run 11-isolation-testing.yml -e products
artillery run 11-isolation-testing.yml -e facts
artillery run 11-isolation-testing.yml -e api-only
```

### Override Target URL

```bash
# Test against different server
artillery run 01-load-testing.yml --target http://staging.example.com:3000
artillery run 01-load-testing.yml --target https://production.example.com
```

### Debug Mode

```bash
# See detailed debug information
DEBUG=http artillery run 00-smoke-testing.yml
```

### Interactive Runner (run-test.js)

Use the interactive menu if you prefer guided selections instead of typing commands:

```bash
node run-test.js
```

- Presents individual tests (0–13) and suites (quick/standard/full/CI) with durations and descriptions.
- Executes the matching npm scripts (e.g., `npm run test:load`) for you.
- Shortcuts: `h` for help, `r` to see report command hints, `b` to run the baseline script, `x` to exit.
- Prerequisite: Start the MorkuPage app first (`cd ../MorkuPage && npm start`), then run the menu from this folder.

---

## Analyzing Results

### Understanding Metrics

#### Request Rate
- **Metric**: `scenariosCreated`, `requestsCompleted`
- **Good**: Matches expected arrival rate
- **Bad**: Significantly lower than expected (system can't keep up)

#### Response Times
- **min**: Fastest response (best case)
- **max**: Slowest response (worst case)
- **median (p50)**: 50% of requests faster than this
- **p95**: 95% of requests faster than this
- **p99**: 99% of requests faster than this

**Example interpretation**:
```
min: 45ms     ← Best case
p50: 120ms    ← Typical user experience
p95: 380ms    ← Acceptable threshold
p99: 850ms    ← Worst acceptable
max: 2300ms   ← Outlier
```

#### Error Rate
- **Metric**: `errors` / `requestsCompleted`
- **Excellent**: 0%
- **Good**: <0.1%
- **Acceptable**: <1%
- **Poor**: >1%
- **Critical**: >5%

#### HTTP Status Codes
- **2xx (Success)**: Good
- **3xx (Redirect)**: Usually OK
- **4xx (Client Error)**: Check test logic
- **5xx (Server Error)**: System problem!

### Sample Analysis

```
Scenario 1: Load Test Results
------------------------------
Total requests:     15,000
Successful:         14,985 (99.9%)
Failed:             15 (0.1%)
Avg response time:  156ms
p95:                320ms
p99:                680ms
Request rate:       50 req/sec

Analysis:
✓ Error rate acceptable (<1%)
✓ P95 within SLA (320ms < 500ms target)
✓ Throughput matches expected load
→ System handles load test successfully
```

---

## Best Practices

### Testing Strategy

1. **Always start with smoke test**
   ```bash
   artillery run 00-smoke-testing.yml
   ```

2. **Run tests in order of intensity**
   - Smoke → Load → Stress → Spike
   - Don't run breakpoint test first!

3. **Establish baselines**
   - Run benchmark test 3-5 times
   - Average results for stable baseline

4. **Test in proper environment**
   - Development: Smoke + Load tests
   - Staging: All tests except breakpoint
   - Production: Smoke + Light load only

### Before Running Tests

✓ Ensure server is running and healthy
✓ Check system resources (CPU, memory, disk)
✓ Close unnecessary applications
✓ Document system state (version, config)
✓ Clear logs and old data
✓ Note any recent changes

### During Tests

✓ Monitor system resources (top, htop)
✓ Watch application logs
✓ Check database performance
✓ Note any anomalies
✓ Don't make system changes

### After Tests

✓ Save results (JSON + HTML reports)
✓ Document findings
✓ Compare with baselines
✓ Identify bottlenecks
✓ Create action items
✓ Clean up test data

### Result Archiving

```bash
# Create results directory
mkdir -p results/$(date +%Y-%m-%d)

# Run test with dated output
artillery run 01-load-testing.yml \
  --output results/$(date +%Y-%m-%d)/load-test.json

# Generate report
artillery report results/$(date +%Y-%m-%d)/load-test.json
```

---

## Recommended Test Sequence

### For New Deployments

```bash
# 1. Verify basic functionality (2 min)
artillery run 00-smoke-testing.yml

# 2. Establish baseline (11 min)
artillery run 01-load-testing.yml --output baseline.json

# 3. Test under stress (10 min)
artillery run 02-stress-testing.yml

# 4. Measure capacity (24 min)
artillery run 07-capacity-testing.yml
```

### For Regular Testing (Weekly/Monthly)

```bash
# Quick health check
artillery run 00-smoke-testing.yml

# Standard load test
artillery run 01-load-testing.yml --output weekly-$(date +%Y-%m-%d).json

# Compare with baseline
artillery report weekly-$(date +%Y-%m-%d).json
```

### Before Major Release

```bash
# 1. Smoke test
artillery run 00-smoke-testing.yml

# 2. Benchmark (for regression detection)
artillery run 08-benchmark-testing.yml --output pre-release-benchmark.json

# 3. Full load test
artillery run 01-load-testing.yml

# 4. Spike test (for marketing events)
artillery run 03-spike-testing.yml

# 5. Soak test (overnight)
artillery run 04-soak-endurance-testing.yml
```

### For Performance Optimization

```bash
# 1. Baseline before changes
artillery run 08-benchmark-testing.yml --output before.json

# 2. Make optimizations
# ... your code changes ...

# 3. Benchmark after changes
artillery run 08-benchmark-testing.yml --output after.json

# 4. Compare results
artillery report before.json
artillery report after.json
```

---

## Troubleshooting

### Issue: "Connection Refused" Errors

**Problem**: Artillery can't connect to server

**Solutions**:
```bash
# 1. Verify server is running
curl http://localhost:3000

# 2. Check correct port
netstat -an | grep 3000

# 3. Check firewall
# Windows: Check Windows Firewall settings
# Linux: sudo ufw status

# 4. Update target URL in test file
# Edit the .yml file and change target: "http://localhost:3000"
```

### Issue: "ECONNRESET" or "Socket Timeout" Errors

**Problem**: Server overwhelmed or network issues

**Solutions**:
- Reduce `arrivalRate` in test
- Increase `timeout` in config
- Check server resources (CPU/memory)
- Verify network stability

### Issue: High Error Rates (>5%)

**Problem**: System can't handle the load

**Solutions**:
```bash
# 1. Check server logs
tail -f ../MorkuPage/server.log

# 2. Monitor resources
htop  # or top on Windows

# 3. Reduce test intensity
# Edit .yml file, reduce arrivalRate by 50%

# 4. Verify server capacity
artillery run 07-capacity-testing.yml
```

### Issue: Artillery Process Crashes

**Problem**: Artillery itself runs out of memory

**Solutions**:
```bash
# 1. Increase Node.js memory
NODE_OPTIONS="--max-old-space-size=4096" artillery run test.yml

# 2. Reduce concurrent scenarios
# Edit .yml file, reduce arrivalRate

# 3. Use distributed testing
# Split test across multiple machines
```

### Issue: Results Inconsistent Between Runs

**Problem**: Unstable baseline

**Solutions**:
- Run tests multiple times (3-5)
- Average results
- Check for background processes
- Use dedicated test machine
- Test at same time of day

### Issue: Failover Test Doesn't Work

**Problem**: Load balancer not configured

**Solutions**:
```bash
# 1. Verify load balancer is running
curl http://localhost:8080

# 2. Check load balancer config
# See test file for nginx/HAProxy examples

# 3. Verify both servers running
curl http://localhost:3000
curl http://localhost:3001
```

---

## Advanced Usage

### Running Tests in CI/CD

#### GitHub Actions Example

```yaml
name: Performance Tests

on:
  push:
    branches: [ main ]

jobs:
  performance-test:
    runs-on: ubuntu-latest

    steps:
    - uses: actions/checkout@v2

    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'

    - name: Install Artillery
      run: npm install -g artillery

    - name: Start Server
      run: |
        cd MorkuPage
        npm install
        npm start &
        sleep 5

    - name: Run Smoke Test
      run: artillery run Artillery/00-smoke-testing.yml

    - name: Run Load Test
      run: artillery run Artillery/01-load-testing.yml --output results.json

    - name: Generate Report
      run: artillery report results.json

    - name: Upload Results
      uses: actions/upload-artifact@v2
      with:
        name: performance-results
        path: results.json.html
```

### Distributed Load Testing

For very high loads, run Artillery from multiple machines:

```bash
# Machine 1
artillery run 01-load-testing.yml --output machine1.json

# Machine 2
artillery run 01-load-testing.yml --output machine2.json

# Combine results (requires custom scripting)
```

### Custom Plugins

Artillery supports plugins for extended functionality:

```yaml
config:
  plugins:
    expect: {}              # Advanced assertions
    metrics-by-endpoint:    # Per-endpoint metrics
      stripQueryString: true
    publish-metrics:        # Send to monitoring systems
      - type: statsd
        host: localhost
        port: 8125
```

---

## Performance Targets (Example SLAs)

### Response Time Targets

| Percentile | Target | Critical |
|------------|--------|----------|
| p50        | <150ms | <300ms   |
| p95        | <500ms | <1000ms  |
| p99        | <1000ms| <2000ms  |

### Availability Targets

| Metric        | Target | Critical |
|---------------|--------|----------|
| Uptime        | 99.9%  | 99.0%    |
| Error Rate    | <0.1%  | <1%      |

### Capacity Targets

| Metric            | Target      |
|-------------------|-------------|
| Peak Load         | 200 req/sec |
| Sustained Load    | 100 req/sec |
| Concurrent Users  | 1000        |

---

## Resources

### Artillery Documentation
- Official Docs: https://www.artillery.io/docs
- API Reference: https://www.artillery.io/docs/reference

### MorkuPage Application
- Location: `../MorkuPage`
- Server: `http://localhost:3000`
- Endpoints:
  - `GET /` - Homepage
  - `GET /facts` - Facts page
  - `GET /product/:id` - Product details
  - `GET /api/home` - Products API
  - `GET /api/facts` - Facts API
  - `GET /api/product/:id` - Product details API

### Performance Testing Resources
- Artillery Examples: https://github.com/artilleryio/artillery-examples
- Load Testing Guide: https://www.artillery.io/learn
- Performance Testing Best Practices: https://martinfowler.com/articles/performance-testing.html

---

## Support & Contribution

### Getting Help
- Check test file comments (each has detailed instructions)
- Review this README
- Check Artillery docs: https://www.artillery.io/docs

### Reporting Issues
- Document which test file you're running
- Include error messages
- Note your environment (OS, Node version, Artillery version)
- Include test output

---

## License

These test files are provided as examples for testing the MorkuPage application.

---

## Summary

You now have a comprehensive load testing suite with 14 different test types:

✓ **00-smoke-testing.yml** - Quick health check
✓ **01-load-testing.yml** - Standard load validation
✓ **02-stress-testing.yml** - Beyond capacity
✓ **03-spike-testing.yml** - Sudden traffic spikes
✓ **04-soak-endurance-testing.yml** - Long-term stability
✓ **05-scalability-testing.yml** - Scaling efficiency
✓ **06-volume-testing.yml** - Large data volumes
✓ **07-capacity-testing.yml** - Maximum capacity
✓ **08-benchmark-testing.yml** - Performance baselines
✓ **09-breakpoint-testing.yml** - Breaking point
✓ **10-concurrency-testing.yml** - Concurrent access
✓ **11-isolation-testing.yml** - Component isolation
✓ **12-resilience-testing.yml** - Failure recovery
✓ **13-failover-testing.yml** - High availability

**Start with smoke testing and work your way up!**

```bash
artillery run 00-smoke-testing.yml
```

Happy Testing! 🚀
