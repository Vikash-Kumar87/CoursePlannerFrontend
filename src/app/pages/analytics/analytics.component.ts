import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxChartsModule } from '@swimlane/ngx-charts';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule, NgxChartsModule],
  templateUrl: './analytics.component.html',
  styleUrl: './analytics.component.css'
})
export class AnalyticsComponent {
  showXAxis = true;
  showYAxis = true;
  gradient = false;
  showLegend = false;
  showXAxisLabel = true;
  xAxisLabel = 'Metric';
  showYAxisLabel = true;
  yAxisLabel = 'Score';

  chartData = [
    { name: 'Dropout Risk (low better)', value: 20 },
    { name: 'Course Difficulty', value: 65 },
    { name: 'Success Probability', value: 75 }
  ];
}
