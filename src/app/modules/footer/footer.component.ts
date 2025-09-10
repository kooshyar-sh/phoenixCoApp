import { Component, Input } from '@angular/core';
import { NewsletterComponent } from '../newsLetter/newsletter.component';
// import { IMasterInfo } from 'src/app/interfaces/master-page/MasterInfo';
// import { MasterService } from 'src/app/services/master.service';

@Component({
    selector: 'app-footer',
    templateUrl: './footer.component.html',
    styleUrls: ['./footer.component.scss'],
    imports:[NewsletterComponent]
})
export class FooterComponent {

  // public firstFooterLinks:boolean ;
  // public secondFooterLinks:boolean ;
  // public thirdFooterLinks:boolean ;

    constructor() {

    }

    showText:boolean = false;
    // @Input() master:IMasterInfo;

    toggleText(){
      this.showText = !this.showText;
    }
}
