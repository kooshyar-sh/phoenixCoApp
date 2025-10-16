import {
  Directive,
  ElementRef,
  HostListener,
  Input,
  Renderer2,
  OnInit
} from '@angular/core';

@Directive({
  selector: '[appAccordion]',
  standalone: true
})
export class AccordionDirective implements OnInit {
  /**
   * CSS selector for the accordion body element.
   * Example: '.accordion-body' or '.filter-body'
   */
  @Input('appAccordion') bodySelector!: string;

  /**
   * If true, allows multiple accordion sections to be open at the same time.
   * If false, opening one section will close the others.
   */
  @Input() allowMultiple: boolean = true;

  /**
   * Determines whether this accordion should start in the open state.
   */
  @Input() open: boolean = false;

  /** Internal flag to track accordion open/closed state. */
  private isOpen = false;

  constructor(private el: ElementRef, private renderer: Renderer2) { }

  /**
   * Lifecycle hook that runs once after the directive is initialized.
   * Sets the initial accordion state (open or closed) based on the `open` input.
   */
  ngOnInit() {
    const body = this.getBody();
    if (body) {
      if (this.open) {
        // Open accordion on initialization (with a delay to ensure DOM is ready)
        setTimeout(() => {
          const header = this.el.nativeElement;
          const icon = header.querySelector('.icon');
          this.renderer.addClass(body, 'collapsed');
          this.renderer.setStyle(body, 'max-height', body.scrollHeight + 'px');
          this.renderer.addClass(icon, 'open');
        });

      } else {
        // Collapse accordion initially
        this.renderer.addClass(body, 'collapsed');
        this.renderer.setStyle(body, 'max-height', '0');
      }
    }
  }

  /**
   * Listens for click events on the host element (accordion header).
   * Toggles the accordion open/closed state and manages multi-accordion behavior.
   */
  @HostListener('click')
  toggleAccordion() {
    const header = this.el.nativeElement;
    const body = this.getBody();
    const icon = header.querySelector('.icon');

    if (!body) return;

    // Determine current state
    this.isOpen = !body.classList.contains('collapsed');

    // If multi-accordion is disabled, close all other accordion bodies
    if (!this.allowMultiple) {
      const parent = header.closest('.filters');
      const allBodies = parent?.querySelectorAll(this.bodySelector);
      const allIcons = parent?.querySelectorAll('.icon');

      // Close all other accordion bodies
      allBodies?.forEach((b: Element) => {
        if (b !== body) {
          this.renderer.addClass(b, 'collapsed');
          this.renderer.setStyle(b, 'max-height', '0');
        }
      });

      // Remove "open" state from all other icons
      allIcons?.forEach((i: Element) => {
        if (i !== icon) {
          this.renderer.removeClass(i, 'open');
        }
      });
    }

    // Toggle current accordion
    this.isOpen = !this.isOpen;

    if (this.isOpen) {
      // Open accordion
      this.renderer.removeClass(body, 'collapsed');
      this.renderer.setStyle(body, 'max-height', body.scrollHeight + 'px');
      this.renderer.addClass(icon, 'open');
    } else {
      // Close accordion
      this.renderer.addClass(body, 'collapsed');
      this.renderer.setStyle(body, 'max-height', '0');
      this.renderer.removeClass(icon, 'open');
    }
  }

  /**
   * Helper method to get the accordion body element
   * relative to the header (the directive host).
   */
  private getBody(): HTMLElement {
    return this.el.nativeElement.parentElement.querySelector(this.bodySelector);
  }
}
