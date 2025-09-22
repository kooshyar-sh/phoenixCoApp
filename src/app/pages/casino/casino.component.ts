import { Component } from '@angular/core';
import { PlinkoComponent } from './components/plinko/plinko.component';
import { WheelComponent } from './components/wheelOfFortune/wheel.component';
import { CoinFlipComponent } from './components/coinFlip/coin-flip.component';
import { MinesComponent } from "./components/mines/mines.component";
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-casino',
  standalone: true,
  templateUrl: './casino.component.html',
  styleUrls: ['./casino.component.scss'],
  imports: [
    NgbNavModule,  
    PlinkoComponent, 
    WheelComponent, 
    CoinFlipComponent, 
    MinesComponent 
  ],
})
export class CasinoComponent {
  activeTab: string = 'plinko';
}
