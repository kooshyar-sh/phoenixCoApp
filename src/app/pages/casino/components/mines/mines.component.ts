import { NgClass, NgFor, NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';

interface Cell {
  hasMine: boolean;
  revealed: boolean;
  multiplier: number;
  exploded?: boolean;
}

@Component({
  selector: 'app-mines',
  templateUrl: './mines.component.html',
  styleUrls: ['./mines.component.scss'],
  imports: [NgIf, NgClass, NgFor]
})
export class MinesComponent implements OnInit {
  gridSize = 5;
  mineCount = 8; // تعداد مین بیشتر
  cells: Cell[][] = [];
  gameOver = false;
  balance = 100;
  currentMultiplier = 1;

  ngOnInit(): void {
    this.startGame();
  }

  startGame() {
    this.gameOver = false;
    this.currentMultiplier = 1;
    this.cells = [];

    for (let i = 0; i < this.gridSize; i++) {
      this.cells[i] = [];
      for (let j = 0; j < this.gridSize; j++) {
        this.cells[i][j] = {
          hasMine: false,
          revealed: false,
          multiplier: parseFloat((Math.random() * 0.7 + 1.1).toFixed(2)) // ضریب 1.1 تا 1.8
        };
      }
    }

    let placedMines = 0;
    while (placedMines < this.mineCount) {
      const row = Math.floor(Math.random() * this.gridSize);
      const col = Math.floor(Math.random() * this.gridSize);
      if (!this.cells[row][col].hasMine) {
        this.cells[row][col].hasMine = true;
        placedMines++;
      }
    }
  }

  revealCell(cell: Cell) {
    if (this.gameOver || cell.revealed) return;

    cell.revealed = true;

    if (cell.hasMine) {
      cell.exploded = true;
      this.gameOver = true;
      Swal.fire({
        icon: 'error',
        title: 'Boom!',
        text: 'You hit a mine. Game Over.',
        confirmButtonText: 'Restart',
        confirmButtonColor: '#ff4d4d'
      }).then(() => this.startGame());
    } else {
      this.currentMultiplier *= cell.multiplier;
      this.balance *= cell.multiplier;
      Swal.fire({
        icon: 'success',
        title: `${cell.multiplier}×!`,
        text: `Current multiplier: ${this.currentMultiplier.toFixed(2)}×`,
        confirmButtonText: 'Continue',
        confirmButtonColor: '#f1c40f'
      });
    }
  }

  cashOut() {
    Swal.fire({
      icon: 'info',
      title: 'Cash Out',
      text: `You cashed out with a balance of ${this.balance.toFixed(2)}`,
      confirmButtonText: 'Restart',
      confirmButtonColor: '#2ecc71'
    }).then(() => this.startGame());
  }
}
