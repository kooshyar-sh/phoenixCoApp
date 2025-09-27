import { Directive, ElementRef, Input, OnDestroy, OnInit } from '@angular/core';

@Directive({
  selector: '[appCounter]',
  standalone: true,
})
export class CounterDirective implements OnInit, OnDestroy {
  @Input('appDecryptedText') text: string = '';
  @Input('appCounter') countTo: number = 0;
  @Input() duration: number = 1000;
  @Input() step: number = 1;

  private observer!: IntersectionObserver;

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.startCount();
            this.observer.disconnect();
          }
        });
      },
      { threshold: 0.5 }
    );
    this.observer.observe(this.el.nativeElement);
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  startCount() {
    const start = 0;
    const end = this.countTo;
    const increment = this.step;
    const range = end - start;
    const steps = Math.ceil(range / increment);
    const stepTime = Math.max(Math.floor(this.duration / steps), 10);

    let current = start;

    const timer = setInterval(() => {
      current += increment;

      if (current >= end) {
        current = end;
        clearInterval(timer);
      }

      this.el.nativeElement.innerText = this.formatNumber(current);
    }, stepTime);
  }

  formatNumber(num: number): string {
    return num.toLocaleString('en-US');
  }
}
