import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WalletComponent } from './wallet/wallet.component';
import { DepositComponent } from './deposit/deposit.component';
import { WithdrawComponent } from './withdraw/withdraw.component';
import { LoginComponent } from './login/login.component';



@NgModule({
  declarations: [
    WalletComponent,
    DepositComponent,
    WithdrawComponent,
    LoginComponent
  ],
  imports: [
    CommonModule
  ]
})
export class AccountModule { }
