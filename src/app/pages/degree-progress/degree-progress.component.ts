import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-degree-progress',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './degree-progress.component.html',
  styleUrl: './degree-progress.component.css'
})
export class DegreeProgressComponent {
  totalCredits = 120;
  completedCredits = 48;
  get percent() { return Math.round((this.completedCredits / this.totalCredits) * 100); }
}
