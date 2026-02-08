import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { format } from 'date-fns';

@Component({
  selector: 'app-clock',
  standalone: true,
  templateUrl: './clock.html',
  styleUrl: './clock.css',
})
export class Clock implements OnInit, OnDestroy {
  readonly hours = signal(0);
  readonly minutes = signal(0);
  readonly seconds = signal(0);
  readonly digitalTime = signal('');
  readonly digitalDate = signal('');
  private intervalId: ReturnType<typeof setInterval> = 0;

  private readonly update = () => {
    const now = new Date();
    this.hours.set((now.getHours() % 12) + now.getMinutes() / 60);
    this.minutes.set(now.getMinutes() + now.getSeconds() / 60);
    this.seconds.set(now.getSeconds());
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    this.digitalTime.set(`${h}:${m}:${s}`);
    this.digitalDate.set(format(now, 'dd-MM-yyyy'));
  };

  ngOnInit() {
    this.update();
    this.intervalId = setInterval(this.update, 1000);
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }
}
