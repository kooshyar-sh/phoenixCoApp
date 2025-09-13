// toast.service.ts
import {
  ApplicationRef,
  ComponentRef,
  EnvironmentInjector,
  Injectable,
  createComponent,
} from '@angular/core';
import { Subject } from 'rxjs';
import { ToastContainerComponent } from './toast-container.component';
import { Toast } from './IToast';

@Injectable({ providedIn: 'root' })
export class ToastService {
  private toastSubject = new Subject<Toast>();
  toastState$ = this.toastSubject.asObservable();
  private containerRef?: ComponentRef<ToastContainerComponent>;

  constructor(
    private appRef: ApplicationRef,
    private injector: EnvironmentInjector
  ) {}

  private ensureContainerExists() {
    if (!this.containerRef) {
      const container = createComponent(ToastContainerComponent, {
        environmentInjector: this.injector,
      });
      this.appRef.attachView(container.hostView);
      const domElem = (container.hostView as any).rootNodes[0] as HTMLElement;
      document.body.appendChild(domElem);
      container.changeDetectorRef.detectChanges();
      this.containerRef = container;
    }
  }

  private showToast(toast: Toast) {
    this.ensureContainerExists();
    const newToast: Toast = {
      type: toast.type || 'info',
      title: toast.title || '',
      message: toast.message || '',
      duration: toast.duration ?? 3000,
      showProgressBar: toast.showProgressBar ?? true,
      clickToClose: toast.clickToClose ?? true,
    };
    this.toastSubject.next(newToast);
  }

  success(message: string, options: Partial<Toast> = {}) {
    this.showToast({ ...options, type: 'success', message });
  }

  error(message: string, options: Partial<Toast> = {}) {
    this.showToast({ ...options, type: 'error', message });
  }

  info(message: string, options: Partial<Toast> = {}) {
    this.showToast({ ...options, type: 'info', message });
  }

  warning(message: string, options: Partial<Toast> = {}) {
    this.showToast({ ...options, type: 'warning', message });
  }
}
