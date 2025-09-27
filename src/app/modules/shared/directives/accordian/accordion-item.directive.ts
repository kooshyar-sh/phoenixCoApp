// accordion-item.directive.ts
import { Directive, HostBinding, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appAccordionItem]'
})
export class AccordionItemDirective {
  @Input() isOpen = false;

  @HostBinding('class.open') get opened() {
    return this.isOpen;
  }

  @HostListener('click') toggle() {
    this.isOpen = !this.isOpen;
  }
}

