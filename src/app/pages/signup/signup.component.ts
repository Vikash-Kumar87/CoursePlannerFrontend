import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup, AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  error = '';

  // ✅ Custom validator for password match
  private passwordMatchValidator: ValidatorFn = (form: AbstractControl): ValidationErrors | null => {
    const password = form.get('password')?.value;
    const confirmPassword = form.get('confirmPassword')?.value;
    return password && confirmPassword && password !== confirmPassword
      ? { passwordMismatch: true }
      : null;
  };

  form: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    role: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]]
  }, { validators: this.passwordMatchValidator });

  submit() {
    console.log("Submit function called", this.form.value);

    if (this.form.invalid) {
      if (this.form.errors?.['passwordMismatch']) {
        this.error = "⚠ Passwords do not match.";
      } else {
        this.error = "Please fill all fields correctly.";
      }
      return;
    }

    const { name, email, role, password } = this.form.value;

    this.auth.signup({ name, email, role, password }).subscribe({
      next: (res) => {
        console.log("Signup Success:", res);
        this.error = '';
        alert("🎉 Account created successfully! Please login now."); 
        this.form.reset();
        this.router.navigate(['/login']); 
      },
      error: (err) => {
        console.error("Signup Error:", err);
        this.error = "⚠ Signup failed. Please try again.";
      }
    });
  }
}
