import { Injectable } from '@angular/core';
import { BehaviorSubject, asyncScheduler } from 'rxjs';
import { observeOn, distinctUntilChanged } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class LoaderService {
  private readonly counter = new BehaviorSubject<number>(0);
  readonly loading$ = this.counter.asObservable().pipe(
    observeOn(asyncScheduler),
    distinctUntilChanged()
  );

  show(): void {
    this.counter.next(this.counter.value + 1);
  }

  hide(): void {
    this.counter.next(Math.max(0, this.counter.value - 1));
  }

  reset(): void {
    this.counter.next(0);
  }
}
