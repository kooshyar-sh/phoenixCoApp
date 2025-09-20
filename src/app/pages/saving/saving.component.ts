import { Component } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CurrencySelectModalComponent } from './components/CurrencySelectModal/currency-select-modal.component';
import { DecimalPipe, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CustomRadioComponent } from '../../modules/shared/components/custom-radio/custom-radio.component';

@Component({
  selector: 'app-saving',
  templateUrl: './saving.component.html',
  styleUrls: ['./saving.component.scss'],
  standalone: true,
  imports:[NgIf, FormsModule, DecimalPipe, CustomRadioComponent]
})
export class SavingComponent {
  selectedToken: any = null;
  selectedPeriod: number = 30;
  saveAmount: number = 0;
  currentYield: number = 0;
  estimatedYield: number = 0;

  constructor(private modalService: NgbModal) {}

  openCurrencyModal() {
    const modalRef = this.modalService.open(CurrencySelectModalComponent, {
      centered: true,
      size: 'md',
    });

    modalRef.result.then((token) => {
      if (token) {
        this.selectedToken = token;
        this.selectedPeriod = 30;
        this.saveAmount = 0;
        this.calculateYield();
      }
    });
  }

  calculateYield() {
    if (!this.selectedToken || !this.saveAmount) {
      this.currentYield = 0;
      this.estimatedYield = 0;
      return;
    }

    // استخراج مینیمم و ماکزیمم درصد از apy
    const [min, max] = this.selectedToken.apy
      .replace('%', '')
      .split('-')
      .map((v: string) => parseFloat(v.trim()));

    // تعیین درصد بر اساس period
    let multiplier = 1;
    switch (this.selectedPeriod) {
      case 30:
        multiplier = 1;
        break;
      case 60:
        multiplier = 1.5;
        break;
      case 180:
        multiplier = 2.5;
        break;
    }

    // درصد فعلی yield
    this.currentYield = Math.round(((min + max) / 2) * multiplier);

    // estimated yield
    this.estimatedYield = (this.saveAmount * this.currentYield) / 100;
  }

  saveSave() {
    console.log(`Staking ${this.saveAmount} ${this.selectedToken.symbol} for ${this.selectedPeriod} days`);
    // اینجا می‌تونید درخواست API یا ذخیره اطلاعات رو اضافه کنید
  }
}
