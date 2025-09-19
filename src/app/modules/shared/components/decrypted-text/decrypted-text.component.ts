// decrypted-text.component.ts
import { NgClass, NgFor } from '@angular/common';
import {
  Component,
  Input,
  ElementRef,
  AfterViewInit,
  OnDestroy,
} from '@angular/core';
import { animate } from 'motion';

@Component({
  selector: 'app-decrypted-text',
  templateUrl: './decrypted-text.component.html',
  styleUrls: ['./decrypted-text.component.scss'],
  imports:[NgClass,NgFor]
})
export class DecryptedTextComponent implements AfterViewInit, OnDestroy {
  @Input() text: string = '';
  @Input() speed: number = 50;
  @Input() maxIterations: number = 10;
  @Input() sequential: boolean = false;
  @Input() revealDirection: 'start' | 'end' | 'center' = 'start';
  @Input() useOriginalCharsOnly: boolean = false;
  @Input() characters: string =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+';
  @Input() className: string = '';
  @Input() parentClassName: string = '';
  @Input() encryptedClassName: string = '';
  @Input() animateOn: 'hover' | 'view' | 'both' = 'hover';

  displayText: string = '';
  revealedIndices: Set<number> = new Set();
  isHovering = false;
  isScrambling = false;
  hasAnimated = false;

  private interval: any;
  private observer?: IntersectionObserver;

  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    this.displayText = this.text;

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
  }

  ngOnDestroy() {
    if (this.interval) clearInterval(this.interval);
    if (this.observer) this.observer.disconnect();
  }

  onMouseEnter() {
    if (this.animateOn === 'hover' || this.animateOn === 'both') {
      this.startScrambling();
    }
  }

  onMouseLeave() {
    if (this.animateOn === 'hover' || this.animateOn === 'both') {
      this.reset();
    }
  }

  private startScrambling() {
    this.isHovering = true;
    this.isScrambling = true;
    let currentIteration = 0;

    this.interval = setInterval(() => {
      if (this.sequential) {
        if (this.revealedIndices.size < this.text.length) {
          const nextIndex = this.getNextIndex(this.revealedIndices);
          this.revealedIndices.add(nextIndex);
          this.updateDisplayText();
        } else {
          this.stopScrambling();
        }
      } else {
        this.updateDisplayText();
        currentIteration++;
        if (currentIteration >= this.maxIterations) {
          this.stopScrambling(true);
        }
      }
    }, this.speed);
  }

  private reset() {
    this.displayText = this.text;
    this.revealedIndices.clear();
    this.isScrambling = false;
    this.isHovering = false;
    if (this.interval) clearInterval(this.interval);
  }

  private stopScrambling(finalize = false) {
    clearInterval(this.interval);
    this.isScrambling = false;
    if (finalize) this.displayText = this.text;
  }

  private updateDisplayText() {
    const oldText = this.displayText;
    const newText = this.shuffleText(this.text, this.revealedIndices);
    this.displayText = newText;

    // انیمیشن نرم با motion
    const spans = this.el.nativeElement.querySelectorAll('.char');
    spans.forEach((span: HTMLElement, i: number) => {
      if (oldText[i] !== newText[i]) {
        animate(span, { opacity: [0.3, 1], scale: [0.8, 1] }, { duration: 0.2 });
      }
    });
  }

  private shuffleText(original: string, revealed: Set<number>): string {
    const availableChars = this.useOriginalCharsOnly
      ? Array.from(new Set(original.split(''))).filter((c) => c !== ' ')
      : this.characters.split('');

    return original
      .split('')
      .map((char, i) => {
        if (char === ' ') return ' ';
        if (revealed.has(i)) return original[i];
        return availableChars[Math.floor(Math.random() * availableChars.length)];
      })
      .join('');
  }

  private getNextIndex(revealed: Set<number>): number {
    const len = this.text.length;
    switch (this.revealDirection) {
      case 'start':
        return revealed.size;
      case 'end':
        return len - 1 - revealed.size;
      case 'center': {
        const mid = Math.floor(len / 2);
        const offset = Math.floor(revealed.size / 2);
        const next =
          revealed.size % 2 === 0 ? mid + offset : mid - offset - 1;
        if (next >= 0 && next < len && !revealed.has(next)) return next;
        for (let i = 0; i < len; i++) {
          if (!revealed.has(i)) return i;
        }
        return 0;
      }
      default:
        return revealed.size;
    }
  }
}
