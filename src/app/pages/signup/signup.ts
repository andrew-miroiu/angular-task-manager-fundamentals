import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';

function passwordsMatch(group: AbstractControl): ValidationErrors | null {
  const password = group.get('password')?.value;
  const confirmPassword = group.get('confirmPassword')?.value;
  return password === confirmPassword ? null : { mismatch: true };
}

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private auth = inject(Auth);

  errorMessage = '';

  signupForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]]
  }, { validators: passwordsMatch });

  onSubmit() {
    if (this.signupForm.invalid) return;

    const { email, password } = this.signupForm.value;
    this.auth.register(email!, password!);
    const success = this.auth.login(email!, password!);

    if (success) {
      this.router.navigate(['/tasks']);
    } else {
      this.errorMessage = 'Eroare la înregistrare!';
    }
  }
}