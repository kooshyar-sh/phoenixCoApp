import { FormGroup, FormControl } from '@angular/forms';

export class BaseComponent {

  public baseUrl: string;
  public loading!: boolean;
  public preloader = true;
  public form!: FormGroup;
  public pagination = {
    limit: 10,
    offset: 1,
    count: -1,
    key: '',
    order: '',
    query: []
  };

  public datePickerConfig = {
    format: 'YYYY/MM/DD',
    opens: 'left'
  };

  constructor(url: string) {
    this.baseUrl = url;
  }

  validateAllFormFields(formGroup: FormGroup) {
    Object.keys(formGroup.controls).forEach(field => {
      const control = formGroup.get(field);
      if (control instanceof FormControl) {
        control.markAsTouched({ onlySelf: true });
      } else if (control instanceof FormGroup) {
        this.validateAllFormFields(control);
      }
    });
  }

}
