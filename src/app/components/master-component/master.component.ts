import {
  Component,
  HostListener,
  Inject,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterModule } from '@angular/router';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { LoadingBarComponent } from '../../modules/shared/components/loading-bar/loading-bar.component';
import { HeaderComponent } from '../../modules/header/header.component';
import { FooterComponent } from '../../modules/footer/footer.component';
import { CryptoTickerComponent } from '../../modules/cryptoTicker/crypto-ticker.component';
import { FloatingClaimButtonComponent } from '../../modules/floatingClaimBtn/floating-claim-button.component';
import { ScrollTopBtnComponent } from '../../modules/shared/components/float-btn/scroll-top-btn.component';
import { BottomNavComponent } from '../../modules/bottomNav/bottom-nav.component';

@Component({
  selector: 'app-master',
  templateUrl: './master.component.html',
  styleUrls: ['./master.component.scss'],
  standalone: true,
  imports:[
    LoadingBarComponent,
    RouterModule,
    HeaderComponent,
    FooterComponent,
    CryptoTickerComponent,
    FloatingClaimButtonComponent,
    ScrollTopBtnComponent,
    BottomNavComponent
  ]
})
export class MasterComponent implements OnInit, OnDestroy {
  destroy$: Subject<void> = new Subject<void>();
  showHeaderAndFooter!: boolean;
  public IndicatorStatus!: number;

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    @Inject(PLATFORM_ID) private platformId: Object,
  ) {
    //#region master resolver

    this.route.data.pipe(takeUntil(this.destroy$)).subscribe((data: any) => {
      if (isPlatformBrowser(this.platformId)) {
        // this.master.isMobile = window.innerWidth < 992;
      }

      // if (data.master) {
      //   this.master.masterInfo = data.master;
      //   if (master.masterInfo.userInfo) {
      //     this.master.setBasketCount(this.master.masterInfo.userInfo.bCount);
      //     this.master.setFavCount(this.master.masterInfo.userInfo.fCount, -1);
      //   } else {
      //     this.master.deleteAuthTokens();
      //     this.master.setBasketCount(this.master.masterInfo.bCount);
      //     this.master.setFavCount(this.master.masterInfo.fCount, -1);
      //   }

      //   this.master.mobileMenu = [];
      // }
    });

    //#endregion

    this.subscribeChatEvents();

    this.router.events.pipe(takeUntil(this.destroy$)).subscribe((evt) => {
      if (evt instanceof NavigationEnd) {
        if (
          evt.url.includes('/account/') ||
          evt.urlAfterRedirects.includes('/account/')
        ) {
          this.showHeaderAndFooter = false;
        } else {
          this.showHeaderAndFooter = true;
        }

        // if (
        //   evt.url.includes('/shop/category') ||
        //   evt.urlAfterRedirects.includes('/shop/category') ||
        //   evt.url.includes('/blog') ||
        //   evt.urlAfterRedirects.includes('/blog')
        // ) {
        //   $('body').attr('style', 'background-color: transparent !important;');
        // } else {
        //   $('body').removeAttr('style');
        // }
      }
    });
  }

  // @HostListener('window:resize', ['$event'])
  // onResize(event) {
  //   if (isPlatformBrowser(this.platformId)) {
  //     if (event.target.innerWidth < 992 !== this.master.isMobile) {
  //       this.master.isMobile = event.target.innerWidth < 992;
  //       this.master.closeMenu();
  //     }
  //   }
  // }

  changeRoute(element: any) {
    // if (
    //   element.target.parentNode &&
    //   element.target.parentNode.tagName === 'A' &&
    //   element.target.parentNode.attributes.href &&
    //   element.target.parentNode.attributes['ng-reflect-router-link'] ===
    //     undefined &&
    //   element.target.parentNode.attributes.target === undefined
    // ) {
    //   const myRoute = decodeURIComponent(
    //     element.target.parentNode.attributes.href.value
    //       .toLowerCase()
    //       .replace('https://ximawear.com/', '/')
    //   );

    //   if (myRoute.startsWith('/') && myRoute.indexOf('?') === -1) {
    //     element.preventDefault();

    //     if (myRoute) {
    //       this.router.navigate([myRoute]);
    //     }
    //   }
    //   if (myRoute.indexOf('?') !== -1) {
    //     element.preventDefault();

    //     this.router.navigate([this.master.getUrlOnly(myRoute)], {
    //       queryParams: this.master.getUrlQueryParamOnly(myRoute),
    //     });
    //   }
    //   return;
    // }

    // if (
    //   element.target.parentNode &&
    //   element.target.tagName === 'A' &&
    //   element.target.attributes.href &&
    //   element.target.attributes.href &&
    //   element.target.attributes['ng-reflect-router-link'] === undefined &&
    //   element.target.attributes['target'] === undefined
    // ) {
    //   const myRoute = decodeURIComponent(
    //     element.target.attributes.href.value
    //       .toLowerCase()
    //       .replace('https://ximawear.com/', '/')
    //   );

    //   if (myRoute.startsWith('/') && myRoute.indexOf('?') === -1) {
    //     element.preventDefault();

    //     if (myRoute) {
    //       this.router.navigate([myRoute]);
    //     }
    //   }
    //   if (myRoute.indexOf('?') !== -1) {
    //     element.preventDefault();

    //     this.router.navigate([this.master.getUrlOnly(myRoute)], {
    //       queryParams: this.master.getUrlQueryParamOnly(myRoute),
    //     });
    //   }

    //   return;
    // }

    // if (
    //   element.target.tagName === 'A' &&
    //   element.target.attributes.href &&
    //   element.target.attributes['ng-reflect-router-link'] &&
    //   element.target.attributes['ng-reflect-router-link'].nodeValue.includes(
    //     '?'
    //   ) &&
    //   element.target.attributes.target === undefined
    // ) {
    //   const myRoute = decodeURIComponent(
    //     element.target.attributes.href.value
    //       .toLowerCase()
    //       .replace('https://ximawear.com/', '/')
    //   );

    //   if (myRoute.startsWith('/') && myRoute.indexOf('?') === -1) {
    //     element.preventDefault();

    //     if (myRoute) {
    //       this.router.navigate([myRoute]);
    //     }
    //   }
    //   if (myRoute.indexOf('?') !== -1) {
    //     element.preventDefault();

    //     this.router.navigate([this.master.getUrlOnly(myRoute)], {
    //       queryParams: this.master.getUrlQueryParamOnly(myRoute),
    //     });
    //   }

    //   return;
    // }

    // بررسی اینکه هدف رویداد یک تصویر داخل یک لینک باشد
    // if (
    //   element.target.tagName === 'IMG' &&
    //   element.target.parentNode.tagName === 'A'
    // ) {
    //   const myRoute = decodeURIComponent(
    //     element.target.parentNode.attributes.href.value
    //       .toLowerCase()
    //       .replace('https://ximawear.com/', '/')
    //   );

    //   if (myRoute.startsWith('http')) return;
    //   if (myRoute.startsWith('/') && myRoute.indexOf('?') === -1) {
    //     element.preventDefault();

    //     if (myRoute) {
    //       this.router.navigate([myRoute]);
    //     }
    //   }
    //   if (myRoute.indexOf('?') !== -1) {
    //     element.preventDefault();

    //     this.router.navigate([this.master.getUrlOnly(myRoute)], {
    //       queryParams: this.master.getUrlQueryParamOnly(myRoute),
    //     });
    //   }

    //   return;
    // }
  }

  private subscribeChatEvents(): void {
    // افزودن به سبد
    // this.signalrService.addBasketEvent
    //   .pipe(takeUntil(this.destroy$))
    //   .subscribe((res: { webSiteCode: number; count: number }) => {
    //     this.master.setBasketCount(res.count);
    //   });

    // حذف از سبد
    // this.signalrService.removeBasketEvent
    //   .pipe(takeUntil(this.destroy$))
    //   .subscribe((res: { webSiteCode: number; count: number }) => {
    //     this.master.setBasketCount(res.count);
    //   });
  }

  ngOnInit(): void {
    // this.currentUrl = this.router.url;
    // console.log('Initial URL:', this.currentUrl);
    // this.router.events.pipe(
    //   filter(event => event instanceof NavigationEnd) // فقط رویدادهای NavigationEnd را گوش بده
    // ).subscribe((event: NavigationEnd) => {
    //   this.currentUrl = event.url;
    //   console.log('Updated URL:', this.currentUrl);
    // });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
