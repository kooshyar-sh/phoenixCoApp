import { Component } from '@angular/core';
import { StakingBoxComponent } from './components/stakingBox/staking-box.component';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-staking',
  templateUrl: './staking.component.html',
  styleUrl: './staking.component.scss',
  standalone: true,
  imports: [StakingBoxComponent, NgFor],
})
export class StakingComponent {
  boxes = [
    {
      apr: 12.5,
      allocation: 1000,
      duration: 30,
      reward: 125,
      frozen: 17800,
      upcoming: 3809,
      claimable: 900,
      totalTokens: 5000,
      progress: 40,
      stakingType: 'XPHX Locked Staking',
    },
    {
      apr: 18,
      allocation: 500,
      duration: 60,
      reward: 150,
      frozen: 17800,
      upcoming: 3809,
      claimable: 900,
      totalTokens: 3000,
      progress: 65,
      stakingType: 'XPHX Flexible Staking',
    },
    {
      apr: 22,
      allocation: 2000,
      duration: 90,
      reward: 600,
      frozen: 17800,
      upcoming: 3809,
      claimable: 900,
      totalTokens: 8000,
      progress: 20,
      stakingType: 'XPHX Locked Staking',
    },
    {
      apr: 10,
      allocation: 750,
      duration: 15,
      reward: 37.5,
      frozen: 17800,
      upcoming: 3809,
      claimable: 900,
      totalTokens: 2500,
      progress: 80,
      stakingType: 'XPHX Flexible Staking',
    },
  ];
}
