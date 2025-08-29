import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './feedback.component.html',
  styleUrl: './feedback.component.css'
})
export class NotificationComponent {
  text = '';
  sentiment: null | 'positive' | 'neutral' | 'negative' = null;

  analyze(): void {
    // Wire to backend sentiment API. For now, quick client-side heuristic:
    const t = this.text.toLowerCase();
    if (!t.trim()) {
      this.sentiment = null;
      return;
    }
    if (t.includes('good') || t.includes('love') || t.includes('great')) {
      this.sentiment = 'positive';
    } else if (t.includes('bad') || t.includes('hate') || t.includes('poor')) {
      this.sentiment = 'negative';
    } else {
      this.sentiment = 'neutral';
    }
  }
}
