import { Component } from '@angular/core';
import { PlinkoComponent } from './components/plinko/plinko.component';
import { WheelComponent } from './components/wheelOfFortune/wheel.component';
import { CoinFlipComponent } from './components/coinFlip/coin-flip.component';

@Component({
  selector: 'app-casino',
  standalone: true,
  templateUrl: './casino.component.html',
  styleUrls: ['./casino.component.scss'],
  imports: [PlinkoComponent, WheelComponent, CoinFlipComponent],
})
export class CasinoComponent {
}
