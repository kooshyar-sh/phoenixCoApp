import { NgFor, NgIf } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-pagination',
  templateUrl: './pagination.component.html',
  styleUrls: ['./pagination.component.scss'],
  imports: [NgFor, NgIf],
})
export class PaginationComponent {
  @Input() totalItems = 0;
  @Input() itemsPerPage = 5;
  @Input() currentPage = 1;

  @Output() currentPageChange = new EventEmitter<number>();

  get totalPages(): number {
    return Math.ceil(this.totalItems / this.itemsPerPage);
  }

  goToPage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.currentPageChange.emit(this.currentPage);
  }

  goToPageNumber(page: number | string) {
    if (typeof page === 'number') {
      this.goToPage(page);
    }
  }

  prev() {
    this.goToPage(this.currentPage - 1);
  }

  next() {
    this.goToPage(this.currentPage + 1);
  }

  /** نمایش صفحات اطراف صفحه فعلی با ... */
  pagesToShow(): (number | string)[] {
    const pages: (number | string)[] = [];
    const total = this.totalPages;
    const current = this.currentPage;
    const delta = 2; // تعداد صفحات قبل و بعد از صفحه فعلی

    let left = Math.max(1, current - delta);
    let right = Math.min(total, current + delta);

    if (left > 2) {
      pages.push(1, '...');
    } else {
      for (let i = 1; i < left; i++) pages.push(i);
    }

    for (let i = left; i <= right; i++) pages.push(i);

    if (right < total - 1) {
      pages.push('...', total);
    } else {
      for (let i = right + 1; i <= total; i++) pages.push(i);
    }

    return pages;
  }
}
