import {
  Directive,
  ElementRef,
  Input,
  OnDestroy,
  AfterViewInit,
} from '@angular/core';

@Directive({
  selector: '[appDecryptedText]',
})
export class DecryptedTextDirective implements AfterViewInit, OnDestroy {
  @Input('appDecryptedText') text: string = '';
  @Input() speed: number = 50;
  @Input() maxIterations: number = 10;
  @Input() characters: string =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+';
  @Input() animateOn: 'hover' | 'view' | 'both' = 'hover';

  private interval: any;
  private originalText: string = '';
  private hasAnimated = false;
  private observer?: IntersectionObserver;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngAfterViewInit() {
    this.originalText = this.text || this.el.nativeElement.innerText;

    if (this.animateOn === 'view' || this.animateOn === 'both') {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !this.hasAnimated) {
              this.startScrambling();
              this.hasAnimated = true;
            }
          });
        },
        { threshold: 0.1 }
      );
      this.observer.observe(this.el.nativeElement);
    }

    if (this.animateOn === 'hover' || this.animateOn === 'both') {
      this.el.nativeElement.addEventListener('mouseenter', () =>
        this.startScrambling()
      );
      this.el.nativeElement.addEventListener('mouseleave', () =>
        this.reset()
      );
    }
  }

  ngOnDestroy() {
    if (this.interval) clearInterval(this.interval);
    if (this.observer) this.observer.disconnect();
  }

  private startScrambling() {
    let iterations = 0;
    clearInterval(this.interval);

    this.interval = setInterval(() => {
      this.el.nativeElement.innerText = this.shuffleText(this.originalText);

      iterations++;
      if (iterations >= this.maxIterations) {
        this.stopScrambling();
      }
    }, this.speed);
  }

  private stopScrambling() {
    clearInterval(this.interval);
    this.el.nativeElement.innerText = this.originalText;
  }

  private reset() {
    this.stopScrambling();
  }

  private shuffleText(original: string): string {
    const chars = this.characters.split('');
    return original
      .split('')
      .map((c) => (c === ' ' ? ' ' : chars[Math.floor(Math.random() * chars.length)]))
      .join('');
  }
}
