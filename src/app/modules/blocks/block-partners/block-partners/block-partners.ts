import {
  AfterViewInit,
  Component,
  ElementRef,
  Inject,
  PLATFORM_ID,
  ViewChild,
  OnDestroy,
} from '@angular/core';
import Swiper from 'swiper';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-block-partners',
  templateUrl: './block-partners.html',
  styleUrls: ['./block-partners.scss'],
  standalone: true,
})
export class BlockPartners implements AfterViewInit, OnDestroy {
  @ViewChild('swiperContainer', { static: false })
  swiperContainer!: ElementRef;

  partnersSwiper!: Swiper | null;
  private readonly isBrowser: boolean;
  private autoUpdateResizeHandler = () => this.updateActivePartnerBox();

  partners = [
    {
      image: '../../../../../assets/images/partner_1657758437.png',
      alt: 'partner 1',
    },
    {
      image: '../../../../../assets/images/partner_1657758486.png',
      alt: 'partner 2',
    },
    {
      image: '../../../../../assets/images/partner_1657758515.png',
      alt: 'partner 3',
    },
    {
      image: '../../../../../assets/images/partner_1657930849.png',
      alt: 'partner 4',
    },
    {
      image: '../../../../../assets/images/partner_1658623604.png',
      alt: 'partner 5',
    },
    {
      image: '../../../../../assets/images/partner_1678297277.jpg',
      alt: 'partner 6',
    },
    {
      image: '../../../../../assets/images/partner_1678297498.jpg',
      alt: 'partner 7',
    },
    {
      image: '../../../../../assets/images/partner_1678298099.jpg',
      alt: 'partner 8',
    },
    {
      image: '../../../../../assets/images/partner_1678298128.jpg',
      alt: 'partner 9',
    },
    {
      image: '../../../../../assets/images/partner_1678300592.jpg',
      alt: 'partner 10',
    },
    {
      image: '../../../../../assets/images/partner_1678300636.jpg',
      alt: 'partner 11',
    },
    {
      image: '../../../../../assets/images/partner_1678300671.jpg',
      alt: 'partner 12',
    },
    {
      image: '../../../../../assets/images/partner_1678300964.jpg',
      alt: 'partner 13',
    },
    {
      image: '../../../../../assets/images/partner_1705766296.jpg',
      alt: 'partner 14',
    },
    {
      image: '../../../../../assets/images/partner_1705766617.jpg',
      alt: 'partner 15',
    },
    {
      image: '../../../../../assets/images/partner_1705766663.png',
      alt: 'partner 16',
    },
    {
      image: '../../../../../assets/images/partner_1705766911.jpg',
      alt: 'partner 17',
    },
    {
      image: '../../../../../assets/images/partner_1744989579.png',
      alt: 'partner 18',
    },
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
    this.partnersSwiper = null;
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    setTimeout(() => {
      if (!this.swiperContainer) {
        console.error('❌ Swiper container not found');
        return;
      }

      this.partnersSwiper = new Swiper(this.swiperContainer.nativeElement, {
        slidesPerView: 3,
        spaceBetween: 10,
        loop: true,
        centeredSlides: true,
        centeredSlidesBounds: true,
        initialSlide: 3,
        observer: true,
        observeParents: true,
        autoplay: {
          delay: 2500,
          disableOnInteraction: false,
        },
        pagination: {
          el: '.swiper-pagination-partners',
          clickable: true,
          bulletClass: 'custom-bullet',
          bulletActiveClass: 'custom-bullet-active',
          renderBullet: (index, className) => {
            return `<span class="${className}" data-index="${index}"></span>`;
          },
        },
        breakpoints: {
          0: { slidesPerView: 1, spaceBetween: 10 },
          320: { slidesPerView: 3, spaceBetween: 10 },
          600: { slidesPerView: 4, spaceBetween: 10 },
          800: { slidesPerView: 5, spaceBetween: 10 },
          1120: { slidesPerView: 7, spaceBetween: 5 },
        },
        on: {
          init: () => {
            this.updateBulletVisibility();
            this.updateActivePartnerBox();
          },
          afterInit: () => this.updateActivePartnerBox(), // به جای imagesReady
          slideChange: () => {
            this.updateBulletVisibility();
            this.updateActivePartnerBox();
          },

          slideChangeTransitionEnd: () => this.updateActivePartnerBox(),
          resize: () => this.updateActivePartnerBox(),
        },
      });

      // در صورت نیاز: وقتی صفحه ری‌سایز میشه هم دستی گوش کن
      window.addEventListener('resize', this.autoUpdateResizeHandler);
    }, 150);
  }

  private updateActivePartnerBox(): void {
    if (!this.partnersSwiper || !this.swiperContainer) return;

    const containerEl = this.swiperContainer.nativeElement as HTMLElement;
    // پاک کردن همه حالت‌ها
    const allBoxes = containerEl.querySelectorAll('.partner-box');
    allBoxes.forEach((b) => b.classList.remove('active'));

    // اول سعی کن روی اسلایدی که Swiper خودش به عنوان "center" مشخص کرده تمرکز کنیم
    let centerSlide = containerEl.querySelector(
      '.swiper-slide.swiper-slide-center'
    ) as HTMLElement | null;

    // fallback اگر center وجود نداشت از active استفاده کن
    if (!centerSlide) {
      centerSlide = containerEl.querySelector(
        '.swiper-slide.swiper-slide-active'
      ) as HTMLElement | null;
    }

    if (centerSlide) {
      const partnerBox = centerSlide.querySelector(
        '.partner-box'
      ) as HTMLElement | null;
      if (partnerBox) partnerBox.classList.add('active');
    } else {
      // آخرین کوشش: محاسبه بر اساس activeIndex (برای شرایط خیلی نادر)
      const slides = this.partnersSwiper.slides;
      if (slides && slides.length) {
        const visible = Math.max(
          1,
          Math.floor(this.partnersSwiper.params.slidesPerView as number)
        );
        const centerIndex = Math.floor(visible / 2);
        const idx =
          (this.partnersSwiper.activeIndex + centerIndex) % slides.length;
        const fallbackSlide = slides[idx] as HTMLElement | undefined;
        if (fallbackSlide) {
          const partnerBox = fallbackSlide.querySelector(
            '.partner-box'
          ) as HTMLElement | null;
          if (partnerBox) partnerBox.classList.add('active');
        }
      }
    }
  }

  private updateBulletVisibility(): void {
    if (!this.partnersSwiper) return;

    const bullets = Array.from(
      document.querySelectorAll<HTMLElement>(
        '.swiper-pagination-partners .custom-bullet'
      )
    );

    const total = bullets.length;
    const activeIndex = this.partnersSwiper.realIndex; // اندیس اسلاید فعال
    const windowSize = 7; // فقط 7 نقطه

    // محاسبه محدوده شروع و پایان
    let start = activeIndex - Math.floor(windowSize / 2);
    let end = activeIndex + Math.floor(windowSize / 2);

    if (start < 0) {
      start = 0;
      end = windowSize - 1;
    }
    if (end >= total) {
      end = total - 1;
      start = Math.max(0, end - windowSize + 1);
    }

    bullets.forEach((bullet, i) => {
      if (i >= start && i <= end) {
        bullet.style.display = 'inline-block';
      } else {
        bullet.style.display = 'none';
      }
    });
  }

  ngOnDestroy(): void {
    window.removeEventListener('resize', this.autoUpdateResizeHandler);
    if (this.partnersSwiper) {
      this.partnersSwiper.destroy(true, true);
      this.partnersSwiper = null;
    }
  }
}
