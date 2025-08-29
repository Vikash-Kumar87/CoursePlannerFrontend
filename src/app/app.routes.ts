import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  // Default route → go to login first
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Auth pages (public)
  { 
    path: 'login', 
    loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent) 
  },
  { 
    path: 'signup', 
    loadComponent: () => import('./pages/signup/signup.component').then(m => m.SignupComponent) 
  },

  // Protected pages (require login)
  { 
    path: 'course-registration', 
    canActivate: [authGuard], 
    loadComponent: () => import('./pages/course-registration/course-registration.component').then(m => m.CourseRegistrationComponent) 
  },
  { 
    path: 'timetable', 
    canActivate: [authGuard], 
    loadComponent: () => import('./pages/timetable/timetable.component').then(m => m.TimetableComponent) 
  },
  { 
    path: 'degree-progress', 
    canActivate: [authGuard], 
    loadComponent: () => import('./pages/degree-progress/degree-progress.component').then(m => m.DegreeProgressComponent) 
  },

  // Public (no guard)
  { 
    path: 'calendar', 
    loadComponent: () => import('./pages/calendar/calendar.component').then(m => m.CalendarComponent) 
  },
  { 
    path: 'analytics', 
    loadComponent: () => import('./pages/analytics/analytics.component').then(m => m.AnalyticsComponent) 
  },
  { 
    path: 'elective-matcher', 
    loadComponent: () => import('./pages/elective-matcher/elective-matcher.component').then(m => m.ElectiveMatcherComponent) 
  },
  { 
    path: 'feedback', 
    loadComponent: () => import('./pages/feedback/feedback.component').then(m => m.NotificationComponent) 
  },

  // Fallback → redirect to login if route not found
  { path: '**', redirectTo: 'login' }
];
