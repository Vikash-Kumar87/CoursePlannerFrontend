import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { tokenInterceptor } from './app/core/token.interceptor';
import { provideAnimations } from '@angular/platform-browser/animations'; 

// 🚀 Bootstrap Angular App
bootstrapApplication(AppComponent, {
  providers: [
    // ✅ Routing
    provideRouter(routes),
     provideAnimations(),

    // ✅ HTTP Client with Token Interceptor
    provideHttpClient(
      withInterceptors([tokenInterceptor])
    ),
  ]
})
.catch(err => console.error('❌ Bootstrap error:', err));
