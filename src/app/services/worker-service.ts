import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class WorkerService {
  run(input: number): Observable<number> {
    return new Observable<number>(observer => {
      if (typeof Worker === 'undefined') {
        observer.next(this.fallback(input));
        observer.complete();
        return;
      }

      const worker = new Worker(new URL('../heavy.worker', import.meta.url));

      worker.onmessage = ({ data }) => {
        observer.next(data);
        observer.complete();
        worker.terminate();
      };

      worker.onerror = err => observer.error(err);

      worker.postMessage(input);

      return () => worker.terminate();
    });
  }

  private fallback(input: number) {
    // por si estás en un entorno sin workers (SSR, etc.)
    return input * 2;
  }
}
