import { Component, Input, OnChanges, SimpleChanges, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import QRCode from 'qrcode';

@Component({
  selector: 'app-custom-qr-code',
  templateUrl: './custom-qr-code.component.html',
  styleUrls: ['./custom-qr-code.component.scss'],
})
export class CustomQrCodeComponent implements OnChanges, AfterViewInit {
  @Input() qrdata: string = '';
  @Input() size: number = 120;
  @ViewChild('canvas', { static: false }) canvas!: ElementRef<HTMLCanvasElement>;

  ngAfterViewInit() {
    if (this.qrdata) this.generateQr();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['qrdata'] && this.canvas) {
      this.generateQr();
    }
  }

  private async generateQr() {
    try {
      await QRCode.toCanvas(this.canvas.nativeElement, this.qrdata, {
        width: this.size,
        color: {
          dark: '#FFD700', // طلایی برای حالت تیره
          light: '#00000000', // شفاف
        },
      });
    } catch (err) {
      console.error('Error generating QR:', err);
    }
  }
}
