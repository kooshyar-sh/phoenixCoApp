import { Component } from '@angular/core';
import { NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';
import { AccordionItemDirective } from '../shared/directives/accordian/accordion-item.directive';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule, NgbAccordionModule, AccordionItemDirective],
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.scss']
})
export class FaqComponent {
  faqs = [
    {
      question: "What is PhoenixCo Token (XPHX)?",
      answer: "PhoenixCo Token (XPHX) is a BEP20 token built on the BNB Smart Chain. It’s used for payments and participation in the PhoenixCo ecosystem."
    },
    {
      question: "How can I buy XPHX?",
      answer: "You can buy XPHX on supported cryptocurrency exchanges compatible with the BNB Smart Chain."
    },
    {
      question: "Is XPHX a safe investment?",
      answer: "XPHX carries high risk due to low liquidity. Always research carefully and diversify your portfolio."
    },
    {
      question: "Can I stake or earn rewards with XPHX?",
      answer: "Currently, limited staking options exist. Check the official PhoenixCo platform for the latest updates."
    },
    {
      question: "Where can I track XPHX prices?",
      answer: "Track XPHX prices on platforms like CoinPaprika, CoinGecko, and Bitget."
    }
  ];
}
