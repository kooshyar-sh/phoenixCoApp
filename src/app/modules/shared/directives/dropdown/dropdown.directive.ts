import {
  Directive,
  ElementRef,
  HostListener,
  Input,
  Renderer2,
} from '@angular/core';

@Directive({
  selector: '[appDropdown]',
})
export class DropdownDirective {
  @Input() triggerMode: 'hover' | 'click' = 'hover';
  private isOpen = false;
  private closeTimeout: any = null;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  // ---------- hover mode ----------
  @HostListener('mouseenter')
  onMouseEnter() {
    if (this.triggerMode === 'hover' && window.innerWidth >= 992) {
      if (this.closeTimeout) {
        clearTimeout(this.closeTimeout);
        this.closeTimeout = null;
      }
      this.openDropdown();
    }
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    if (this.triggerMode === 'hover' && window.innerWidth >= 992) {
      this.closeTimeout = setTimeout(() => {
        this.closeDropdown();
        this.closeTimeout = null;
      }, 200);
    }
  }

  // ---------- click mode ----------
  @HostListener('click')
  onClick() {
    if (this.triggerMode === 'click' || window.innerWidth < 992) {
      this.isOpen ? this.closeDropdown() : this.openDropdown();
    }
  }

  // وقتی بیرون کلیک شد
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (
      this.triggerMode === 'click' &&
      this.isOpen &&
      !this.el.nativeElement.contains(event.target)
    ) {
      this.closeDropdown();
    }
  }

  private openDropdown() {
    this.renderer.addClass(this.el.nativeElement, 'open');
    this.isOpen = true;
  }

  private closeDropdown() {
    this.renderer.removeClass(this.el.nativeElement, 'open');
    this.isOpen = false;
  }
}
