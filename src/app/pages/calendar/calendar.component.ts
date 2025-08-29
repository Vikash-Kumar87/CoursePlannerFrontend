import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './calendar.component.html',
  styleUrl: './calendar.component.css'
})
export class CalendarComponent {
  // Stub buttons to integrate Google/Outlook via backend OAuth redirect
  connect(provider: 'google' | 'outlook') {
    // window.location.href = `${environment.apiBase}/calendar/connect/${provider}`
    alert('Connect ' + provider + ' (wire this to your backend OAuth endpoint)');
  }
}
