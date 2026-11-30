/**
 * Unit 5 (Lectures 49, 52, 55, 58):
 * Real-Time Pub/Sub Event Stream, Microservice Circuit Breaker, Serverless Handler,
 * and Performance Profiling with perf_hooks.
 *
 * Run: node Unit5_WebSocket_Microservice_Profiler.js
 */
const { EventEmitter } = require('events');
const { performance } = require('perf_hooks');

// 1. Real-Time Channel / Pub-Sub (mirrors WebSocket/Socket.io room broadcasts)
class AttendanceChannel extends EventEmitter {
  broadcastAttendance(studentId, status) {
    const event = { studentId, status, timestamp: new Date().toISOString() };
    this.emit('attendance:update', event);
    return event;
  }
}

// 2. Microservice Circuit Breaker for inter-service resilience
class CircuitBreaker {
  constructor(fn, failureThreshold = 2) {
    this.fn = fn;
    this.failureThreshold = failureThreshold;
    this.failures = 0;
    this.state = 'CLOSED';
  }

  async call(arg) {
    if (this.state === 'OPEN') {
      throw new Error('Circuit OPEN: fallback response triggered');
    }
    try {
      const result = await this.fn(arg);
      this.failures = 0;
      return result;
    } catch (err) {
      this.failures += 1;
      if (this.failures >= this.failureThreshold) {
        this.state = 'OPEN';
      }
      throw err;
    }
  }
}

// 3. Serverless Event-Driven Handler (FaaS / AWS Lambda style)
async function lambdaAttendanceHandler(event) {
  const { studentId, action } = event;
  return {
    statusCode: 200,
    body: JSON.stringify({ processed: true, studentId, action })
  };
}

// 4. Performance Profiling Helper
async function profileAsync(label, iterations, fn) {
  const durations = [];
  for (let i = 0; i < iterations; i += 1) {
    const t0 = performance.now();
    await fn(i);
    durations.push(performance.now() - t0);
  }
  durations.sort((a, b) => a - b);
  const p95 = durations[Math.floor(durations.length * 0.95)];
  const avg = durations.reduce((a, b) => a + b, 0) / durations.length;
  console.log(`[Profiler] ${label} | runs=${iterations} avg=${avg.toFixed(3)}ms p95=${p95.toFixed(3)}ms`);
}

async function main() {
  const channel = new AttendanceChannel();
  channel.on('attendance:update', (evt) => {
    console.log('[RealTime Event]', evt);
  });
  channel.broadcastAttendance('590015329', 'PRESENT');

  let attempt = 0;
  const unstableNotificationService = async () => {
    attempt += 1;
    if (attempt <= 2) throw new Error('Downstream timeout');
    return 'Delivered';
  };

  const breaker = new CircuitBreaker(unstableNotificationService, 2);
  for (let i = 1; i <= 3; i += 1) {
    try {
      await breaker.call();
    } catch (err) {
      console.log(`[CircuitBreaker Attempt ${i}] state=${breaker.state} msg="${err.message}"`);
    }
  }

  await profileAsync('lambdaAttendanceHandler', 50, (i) =>
    lambdaAttendanceHandler({ studentId: `S-${i}`, action: 'MARK' })
  );
}

if (require.main === module) {
  main();
}

module.exports = { AttendanceChannel, CircuitBreaker, lambdaAttendanceHandler };
