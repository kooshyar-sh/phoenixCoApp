import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-custom-radio',
  templateUrl: './custom-radio.component.html',
  styleUrls: ['./custom-radio.component.scss'],
})
export class CustomRadioComponent {
  @Input() checked: boolean = false;
  @Input() disabled: boolean = false;
  @Input() label: string = '';
  @Output() checkedChange = new EventEmitter<boolean>();

  select() {
    if (this.disabled || this.checked) return;
    this.checked = true;
    this.checkedChange.emit(this.checked);
  }
}
