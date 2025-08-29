import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, User } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  error = '';

  form: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  submit() {
    if (this.form.invalid) {
      this.error = 'Please fill in all fields correctly';
      return;
    }

    const { email, password } = this.form.value;

    this.auth.login(email!, password!).subscribe({
      next: (user: User) => {
        // ✅ Save user (no token, since backend doesn’t issue JWT yet)
        this.auth.saveAuth(user);

        // ✅ Clear form
        this.form.reset();

        // ✅ Navigate after success
        this.router.navigateByUrl('/timetable');
      },
      error: err => {
        this.error = err?.error?.message || 'Login failed';

        // ✅ Clear only password
        this.form.patchValue({ password: '' });
      }
    });
  }
}
