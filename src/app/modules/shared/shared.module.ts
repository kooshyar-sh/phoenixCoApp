import {NgModule} from '@angular/core';

import {CommonModule} from '@angular/common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {RouterModule} from '@angular/router';
// import {CheckboxModule} from '../checkbox/checkbox.module';
// import {CollapseModule} from '../collapse';
// import {RadioModule} from '../radio/radio.module';
// import {BlockHeaderComponent} from './components/block-header/block-header.component';
// import {InputNumberComponent} from './components/input-number/input-number.component';
// import {PaginationComponent} from './components/pagination/pagination.component';
// import {PostCardComponent} from './components/post-card/post-card.component';
// import {ProductCardComponent} from './components/product-card/product-card.component';
// import {ProductFormComponent} from './components/product-form/product-form.component';
// import {RatingComponent} from './components/rating/rating.component';
// import {WidgetCategoriesComponent} from './widgets/widget-categories/widget-categories.component';
// import {DiscountPipe, SafeHtmlPipe, UrlSlugPipe} from './pipes/discount.pipe';
// import {WaitingModule} from './components/waiting/waiting.module';
// import {MoreImageComponent} from './components/more-image/more-image.component';
// import {NgbTooltipModule} from "@ng-bootstrap/ng-bootstrap";
// import {QuickViewComponent} from "./components/quick-view/quick-view.component";
// import {OnlyNumber} from "./directives/numbers-only.directive";
// import {RaysazSlickCarouselComponent, RaysazSlickItemDirective} from "./components/slick.component";
// import {LazyLoadDirective} from "./directives/lazy-load.directive";


@NgModule({
  declarations: [
    // BlockHeaderComponent,
    // InputNumberComponent,
    // PaginationComponent,
    // PostCardComponent,
    // ProductCardComponent,
    // ProductFormComponent,
    // RatingComponent,
    // QuickViewComponent,
    // WidgetCategoriesComponent,
    // MoreImageComponent,
    // OnlyNumber,
    // DiscountPipe,
    // UrlSlugPipe,
    // SafeHtmlPipe,
    // LazyLoadDirective
  ],
  exports: [
    // CheckboxModule,
    // BlockHeaderComponent,
    // InputNumberComponent,
    // PaginationComponent,
    // PostCardComponent,
    // ProductCardComponent,
    // ProductFormComponent,
    // RatingComponent,
    // QuickViewComponent,
    // WidgetCategoriesComponent,
    // OnlyNumber,
    // DiscountPipe,
    // UrlSlugPipe,
    // SafeHtmlPipe,
    // WaitingModule,
    // LazyLoadDirective
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    // CheckboxModule,
    // CollapseModule,
    // RadioModule,
    // WaitingModule,
    // NgbTooltipModule,

    // RaysazSlickCarouselComponent,
    // RaysazSlickItemDirective
  ],
  providers: [
    // UrlSlugPipe
  ]
})
export class SharedModule {
}
