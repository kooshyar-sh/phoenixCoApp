import { NgClass, NgFor, NgStyle } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  ViewChild,
} from '@angular/core';
import { Engine, Render, Runner, World, Bodies, Body, Events } from 'matter-js';

@Component({
  selector: 'app-plinko',
  templateUrl: './plinko.component.html',
  styleUrls: ['./plinko.component.scss'],
  imports: [NgFor, NgClass, NgStyle],
})
export class PlinkoComponent implements AfterViewInit {
  @ViewChild('plinkoCanvas', { static: false })
  canvasRef!: ElementRef<HTMLDivElement>;

  private engine!: Engine;
  private render!: Render;
  private world!: World;

  width = 400;
  height = 500;
  slotWidth = 0;
  slotMarginBottom = 30; // فاصله پایین اسلات‌ها برای لیبل‌ها

  multipliers: number[] = [9, 4, 2, 0.2, 0.2, 0.2, 2, 4, 9];
  slotBodies: any[] = [];

  totalScore: number = 0;
  betAmount: number = 10;

  ngAfterViewInit(): void {
    this.updateDimensions();
    this.initMatter();
    this.createPegs();
    this.createWalls();
    this.createSlots();
    this.listenCollisions();
  }

  @HostListener('window:resize')
  updateDimensions() {
    const maxWidth = 350; // حداکثر عرض بورد
    const containerWidth =
      window.innerWidth < maxWidth ? window.innerWidth - 20 : maxWidth;
    this.width = containerWidth;
    this.height = 400; // ارتفاع مناسب موبایل
    this.slotWidth = this.width / this.multipliers.length;

    if (this.render) {
      this.render.canvas.width = this.width;
      this.render.canvas.height = this.height;
    }
  }

  createPegs() {
    const spacingX = this.width / 14;
    const spacingY = 35;
    const firstRowY = 30;

    for (let row = 0; row < 10; row++) {
      const pegsInRow = 3 + row;
      const offsetX = this.width / 2 - ((pegsInRow - 1) * spacingX) / 2;

      for (let col = 0; col < pegsInRow; col++) {
        const peg = Bodies.circle(
          offsetX + col * spacingX,
          firstRowY + row * spacingY,
          3,
          { isStatic: true, render: { fillStyle: 'white' } }
        );
        World.add(this.world, peg);
      }
    }
  }

  dropBall() {
    const startX = this.width / 2;
    const ball = Bodies.circle(startX, 20, 7, {
      restitution: 0.45,
      label: 'ball',
      render: { fillStyle: 'red' },
    });

    Body.setVelocity(ball, { x: (Math.random() - 0.5) * 1.5, y: 4 });
    World.add(this.world, ball);
  }

  initMatter() {
    this.engine = Engine.create();
    this.world = this.engine.world;

    this.render = Render.create({
      element: this.canvasRef.nativeElement,
      engine: this.engine,
      options: {
        width: this.width,
        height: this.height,
        wireframes: false,
        background: 'var(--active-bg)',
      },
    });

    Render.run(this.render);
    const runner = Runner.create();
    Runner.run(runner, this.engine);

    Events.on(this.engine, 'beforeUpdate', () => {
      this.world.bodies.forEach((body) => {
        if (body.label === 'ball') {
          const centerX = this.width / 2;
          const forceX = (centerX - body.position.x) * 0.0000002;
          Body.applyForce(body, body.position, { x: forceX, y: 0 });
        }
      });
    });
  }

  createWalls() {
    const thickness = 20;
    const ground = Bodies.rectangle(
      this.width / 2,
      this.height + 10,
      this.width,
      thickness,
      { isStatic: true }
    );
    const leftWall = Bodies.rectangle(
      -10,
      this.height / 2,
      thickness,
      this.height,
      { isStatic: true }
    );
    const rightWall = Bodies.rectangle(
      this.width + 10,
      this.height / 2,
      thickness,
      this.height,
      { isStatic: true }
    );

    World.add(this.world, [ground, leftWall, rightWall]);
  }

  createSlots() {
    this.slotBodies = [];
    const slotHeight = 20;

    this.multipliers.forEach((multiplier, i) => {
      const x = i * this.slotWidth + this.slotWidth / 2;
      const y = this.height - slotHeight / 2 - this.slotMarginBottom;
      const slot = Bodies.rectangle(x, y, this.slotWidth, slotHeight, {
        isStatic: true,
        label: `slot-${i}`,
        render: { fillStyle: 'transparent' },
      });
      this.slotBodies.push(slot);
      World.add(this.world, slot);
    });
  }

  listenCollisions() {
    Events.on(this.engine, 'collisionStart', (event) => {
      event.pairs.forEach((pair) => {
        const bodyA = pair.bodyA;
        const bodyB = pair.bodyB;

        if (bodyA.label.startsWith('slot-') && bodyB.label === 'ball') {
          this.handleBallHit(bodyB, bodyA);
        }
        if (bodyB.label.startsWith('slot-') && bodyA.label === 'ball') {
          this.handleBallHit(bodyA, bodyB);
        }
      });
    });
  }

  handleBallHit(ball: any, slot: any) {
    const slotIndex = parseInt(slot.label.split('-')[1], 10);
    const multiplier = this.multipliers[slotIndex];
    this.totalScore += this.betAmount * multiplier;

    const slotDiv = document.getElementById(`slot-${slotIndex}`);
    if (slotDiv) {
      slotDiv.classList.add('hit');
      setTimeout(() => slotDiv.classList.remove('hit'), 500);
    }

    World.remove(this.world, ball);
  }

  getSlotLabelStyle(index: number) {
    const slotHeight = 20;
    const y = this.height - slotHeight - this.slotMarginBottom + 5;

    return {
      width: `${this.slotWidth}px`,
      left: `${index * this.slotWidth}px`,
      top: `${y}px`,
      position: 'absolute',
    };
  }
}
