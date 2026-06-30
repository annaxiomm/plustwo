export class Timer {
  start_time: number;
  elapsed: number;
  running: boolean;
  constructor() {
    this.start_time = 0;
    this.elapsed = 0;
    this.running = false;
  }

  start() {
    if (this.running) {
      return;
    }

    this.start_time = Date.now();
    this.running = true;
  }

  stop() {
    if (!this.running) {
      return;
    }
    this.elapsed = Date.now() - this.start_time;
    this.running = false;
  }

  reset() {
    this.elapsed = 0;
    this.start_time = 0;
    this.running = false;
  }

  get_time() {
    if (this.running) {
      this.elapsed = Date.now() - this.start_time;
    }
    return this.elapsed;
  }
}
