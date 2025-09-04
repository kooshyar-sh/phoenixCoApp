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
  private insideMenu = false;
  private closeTimeout: any = null;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  @HostListener('mouseenter')
  onMouseEnter() {
    // پاک کردن تایمر بسته شدن اگر وجود دارد
    if (this.closeTimeout) {
      clearTimeout(this.closeTimeout);
      this.closeTimeout = null;
    }
    
    if (this.triggerMode === 'hover' && window.innerWidth >= 992) {
      this.openDropdown();
    }
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    if (this.triggerMode === 'hover' && window.innerWidth >= 992) {
      // ایجاد تاخیر 300 میلی‌ثانیه قبل از بستن منو
      this.closeTimeout = setTimeout(() => {
        if (!this.insideMenu) {
          this.closeDropdown();
        }
        this.closeTimeout = null;
      }, 300);
    }
  }

  // بررسی حرکت موس روی منو
  @HostListener('document:mouseover', ['$event'])
  onDocumentHover(event: MouseEvent) {
    const menu = this.el.nativeElement.querySelector('.custom-dropdown-menu');
    if (menu && menu.contains(event.target)) {
      this.insideMenu = true;
      // پاک کردن تایمر بسته شدن اگر کاربر به منو برگردد
      if (this.closeTimeout) {
        clearTimeout(this.closeTimeout);
        this.closeTimeout = null;
      }
    } else if (
      this.isOpen &&
      !this.el.nativeElement.contains(event.target)
    ) {
      this.insideMenu = false;
      this.closeDropdown();
    }
  }

  @HostListener('click')
  onClick() {
    if (this.triggerMode === 'click' || window.innerWidth < 992) {
      this.isOpen ? this.closeDropdown() : this.openDropdown();
    }
  }

  private openDropdown() {
    this.renderer.addClass(this.el.nativeElement, 'open');
    this.isOpen = true;
  }

  private closeDropdown() {
    this.renderer.removeClass(this.el.nativeElement, 'open');
    this.isOpen = false;
    this.insideMenu = false;
  }
}