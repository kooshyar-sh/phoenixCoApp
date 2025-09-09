import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeRoutingModule } from './home-routing.module';
import { PageTwoComponent } from './pages/page-two/page-two.component';
import { TokenStatsComponent } from "../../modules/XphxState/token-stats.component";
import { AboutPhoenixComponent } from '../../modules/aboutPhoenix/about-phoenix.component';
import { BlockPartners } from '../../modules/blocks/block-partners/block-partners/block-partners';

@NgModule({
  declarations: [
    PageTwoComponent,
  ],
  imports: [
    CommonModule,
    HomeRoutingModule,
    TokenStatsComponent,
    AboutPhoenixComponent,
    BlockPartners
]
})
export class HomeModule {}
