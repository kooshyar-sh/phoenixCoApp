// toast-container.component.ts
import { Component, ChangeDetectorRef, ViewEncapsulation } from '@angular/core';
import { CommonModule, NgForOf, NgIf, NgClass } from '@angular/common';
import { ToastService } from './toast.service';
import { Toast } from './IToast';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [CommonModule, NgForOf, NgIf, NgClass],
  encapsulation: ViewEncapsulation.None,
  template: `
    <div class="my-toast-container">
      <div
        *ngFor="let toast of toasts"
        class="my-toast"
        [ngClass]="toast.type"
        (click)="toast.clickToClose && removeToast(toast)"
      >
        <div class="my-toast-content">
          <i class="my-toast-icon" [ngClass]="getIconClass(toast.type)"></i>
          <div class="my-toast-text">
            <div *ngIf="toast.title" class="my-toast-header">
              {{ toast.title }}
            </div>
            <div class="my-toast-message">{{ toast.message }}</div>
          </div>
        </div>
        <div
          *ngIf="toast.showProgressBar"
          class="my-toast-progress"
          [ngClass]="toast.type + '-bar'"
          [style.animation-duration.ms]="toast.duration || 3000"
        ></div>
      </div>
    </div>
  `,
  styles: [
    `
      .my-toast-container {
        position: fixed;
        top: 20px;
        right: 20px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        z-index: 10000;
      }
      .my-toast {
        position: relative;
        min-width: 300px;
        max-width: 350px;
        padding: 12px 16px;
        border-radius: 6px;
        color: #fff;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
        animation: fadeIn 0.3s ease-in;
        overflow: hidden;
        cursor: default;
      }
      .my-toast-content {
        display: flex;
        align-items: flex-start;
        gap: 12px;
      }
      .my-toast-icon {
        font-size: 20px;
        margin-top: 2px;
      }
      .my-toast-text {
        flex: 1;
      }
      .my-toast-header {
        font-weight: bold;
        margin-bottom: 4px;
        font-size: 15px;
      }
      .my-toast-message {
        font-size: 14px;
      }

      .success {
        background-color: #2e7d32;
      }
      .error {
        background-color: #c62828;
      }
      .info {
        background-color: #1565c0;
      }
      .warning {
        background-color: #ef6c00;
      }

      .my-toast-progress {
        position: absolute;
        bottom: 0;
        left: 0;
        height: 4px;
        width: 100%;
        animation-name: shrinkBar;
        animation-timing-function: linear;
        animation-fill-mode: forwards;
      }
      .success-bar {
        background-color: #66bb6a;
      }
      .error-bar {
        background-color: #ef5350;
      }
      .info-bar {
        background-color: #42a5f5;
      }
      .warning-bar {
        background-color: #ffa726;
      }

      @keyframes fadeIn {
        from {
          opacity: 0;
          transform: translateY(-10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      @keyframes shrinkBar {
        from {
          width: 100%;
        }
        to {
          width: 0%;
        }
      }

      @media (max-width: 576px) {
        .my-toast-container {
          top: 10px;
          left: 50%;
          right: auto;
          transform: translateX(-50%);
          width: 90%;
          max-width: 100%;
          align-items: center;
        }
        .my-toast {
          min-width: unset;
          width: 100%;
          max-width: 100%;
          padding: 10px 12px;
        }
        .my-toast-icon {
          font-size: 18px;
        }
        .my-toast-header {
          font-size: 14px;
        }
        .my-toast-message {
          font-size: 13px;
        }
      }
    `,
  ],
})
export class ToastContainerComponent {
  toasts: Toast[] = [];
  private timeoutMap = new Map<Toast, any>();

  constructor(
    private toastService: ToastService,
    private cd: ChangeDetectorRef
  ) {
    this.toastService.toastState$.subscribe((toast) => {
      this.toasts.push(toast);
      this.cd.detectChanges();
      const timeoutId = setTimeout(
        () => this.removeToast(toast),
        toast.duration || 3000
      );
      this.timeoutMap.set(toast, timeoutId);
    });
  }

  getIconClass(type: string): string {
    switch (type) {
      case 'success':
        return 'bi bi-check-circle-fill';
      case 'error':
        return 'bi bi-x-circle-fill';
      case 'warning':
        return 'bi bi-exclamation-triangle-fill';
      case 'info':
      default:
        return 'bi bi-info-circle-fill';
    }
  }

  removeToast(toast: Toast) {
    this.toasts = this.toasts.filter((t) => t !== toast);
    const timeout = this.timeoutMap.get(toast);
    if (timeout) clearTimeout(timeout);
    this.timeoutMap.delete(toast);
    this.cd.detectChanges();
  }
}
