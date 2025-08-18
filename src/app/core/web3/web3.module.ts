import { NgModule, ModuleWithProviders } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Web3Service } from '../services/web3.service';

@NgModule({
  imports: [CommonModule]
})
export class Web3Module {
  static forRoot(): ModuleWithProviders<Web3Module> {
    return {
      ngModule: Web3Module,
      providers: [Web3Service]
    };
  }
}
