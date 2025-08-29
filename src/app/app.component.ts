import { Component, HostListener, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';  
import { ThemeService } from './core/theme.service';
import { AuthService } from './core/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']   // ✅ correct property
})
export class AppComponent {
  // 🔹 Services
  theme = inject(ThemeService);
  auth = inject(AuthService);
  router = inject(Router);

  // 🔹 Mobile menu state
  isMenuOpen = false;
  isMobile = false;

  constructor() {
    this.checkScreenSize();
  }

  // ✅ Detect window resize
  @HostListener('window:resize')
  onResize() {
    this.checkScreenSize();
  }

  // ✅ Check if mobile or desktop
  checkScreenSize() {
    if (typeof window !== 'undefined') {
      this.isMobile = window.innerWidth < 640; // Tailwind "sm" breakpoint
      if (!this.isMobile) {
        this.isMenuOpen = false; // reset menu if desktop
      }
    }
  }

  // ✅ Toggle menu open/close
  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  // ✅ Close menu after clicking a link
  closeMenu() {
    if (this.isMobile) {
      this.isMenuOpen = false;
    }
  }

  // ✅ Logout + close menu
  logout() {
    this.auth.logout();            
    this.closeMenu();
    this.router.navigate(['/login']); 
  }
}
