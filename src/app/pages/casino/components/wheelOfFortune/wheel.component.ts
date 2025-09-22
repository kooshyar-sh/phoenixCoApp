import {
  AfterViewInit,
  Component,
  ElementRef,
  ViewChild
} from "@angular/core";

@Component({
  selector: "app-wheel",
  templateUrl: "./wheel.component.html",
  styleUrls: ["./wheel.component.scss"],
})
export class WheelComponent implements AfterViewInit {
  @ViewChild("wheelCanvas", { static: false })
  canvasRef!: ElementRef<HTMLCanvasElement>;

  private ctx!: CanvasRenderingContext2D;
  private prizes: string[] = [
    "10 XPHX",
    "5 XPHX",
    "Lose",
    "20 XPHX",
    "Try Again",
    "50 XPHX",
    "2 XPHX",
    "Jackpot 🎉"
  ];

  private startAngle = 0;
  private arc: number = 0;
  private spinTimeout: any;
  spinning = false;

  balance = 100;
  lastPrize: string = "-";

  ngAfterViewInit(): void {
    this.ctx = this.canvasRef.nativeElement.getContext("2d")!;
    this.arc = (Math.PI * 2) / this.prizes.length;
    this.drawWheel();
  }

  drawWheel() {
    const ctx = this.ctx;
    const canvas = this.canvasRef.nativeElement;
    const outsideRadius = 150;
    const textRadius = 110;
    const insideRadius = 30;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < this.prizes.length; i++) {
      const angle = this.startAngle + i * this.arc;
      ctx.fillStyle = i % 2 === 0 ? "#e67e22" : "#3498db";

      ctx.beginPath();
      ctx.arc(175, 175, outsideRadius, angle, angle + this.arc, false);
      ctx.arc(175, 175, insideRadius, angle + this.arc, angle, true);
      ctx.fill();

      ctx.save();
      ctx.fillStyle = "white";
      ctx.translate(
        175 + Math.cos(angle + this.arc / 2) * textRadius,
        175 + Math.sin(angle + this.arc / 2) * textRadius
      );
      ctx.rotate(angle + this.arc / 2 + Math.PI / 2);
      ctx.fillText(this.prizes[i], -ctx.measureText(this.prizes[i]).width / 2, 0);
      ctx.restore();
    }

    // فلش بالای چرخ
    ctx.fillStyle = "black";
    ctx.beginPath();
    ctx.moveTo(175 - 10, 20);
    ctx.lineTo(175 + 10, 20);
    ctx.lineTo(175, 50);
    ctx.fill();
  }

  spinWheel() {
    if (this.spinning) return;
    this.spinning = true;

    const spinAngleStart = Math.random() * 10 + 10;
    const spinTimeTotal = Math.random() * 3000 + 4000;
    let spinTime = 0;

    const rotateWheel = () => {
      spinTime += 30;
      if (spinTime >= spinTimeTotal) {
        this.stopRotateWheel();
        return;
      }
      const spinAngle =
        spinAngleStart - this.easeOut(spinTime, 0, spinAngleStart, spinTimeTotal);
      this.startAngle += (spinAngle * Math.PI) / 180;
      this.drawWheel();
      this.spinTimeout = setTimeout(rotateWheel, 30);
    };

    rotateWheel();
  }

  stopRotateWheel() {
    clearTimeout(this.spinTimeout);
    const degrees = (this.startAngle * 180) / Math.PI + 90;
    const arcd = (this.arc * 180) / Math.PI;
    const index = Math.floor((360 - (degrees % 360)) / arcd);
    const prize = this.prizes[index];

    this.lastPrize = prize;

    // جایزه به موجودی اضافه بشه
    if (prize.includes("XPHX")) {
      const amount = parseInt(prize);
      this.balance += amount;
    } else if (prize === "Lose") {
      this.balance -= 10;
    }

    this.spinning = false;
  }

  easeOut(t: number, b: number, c: number, d: number) {
    const ts = (t /= d) * t;
    const tc = ts * t;
    return b + c * (tc + -3 * ts + 3 * t);
  }
}
