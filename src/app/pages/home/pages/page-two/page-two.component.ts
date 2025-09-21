import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TokenStatsComponent } from '../../../../modules/XphxState/token-stats.component';
import { AboutPhoenixComponent } from '../../../../modules/aboutPhoenix/about-phoenix.component';
import { BlockPartners } from '../../../../modules/blocks/block-partners/block-partners/block-partners';
import { PlinkoComponent } from '../../../../modules/shared/plinko/plinko.component';

@Component({
  selector: 'app-page-two',
  standalone: true,
  imports: [
    CommonModule,
    TokenStatsComponent,
    AboutPhoenixComponent,
    BlockPartners,
    PlinkoComponent
  ],
  templateUrl: './page-two.component.html',
  styleUrls: ['./page-two.component.scss']
})
export class PageTwoComponent {}
