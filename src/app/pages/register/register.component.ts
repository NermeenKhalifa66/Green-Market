import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  registerForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  submit() {
    if (this.registerForm.valid) {
      const userData = this.registerForm.value;

    
      const users = JSON.parse(localStorage.getItem('users') || '[]');

      const existingUser = users.find((user: any) => user.email === userData.email);

      if (existingUser) {
        alert('This email is already registered. Please use another one.');
        return; 
      }

 
      users.push(userData);
      localStorage.setItem('users', JSON.stringify(users));

      alert('Account Created Successfully');
      this.router.navigate(['/login']);
    } else {
      alert('Please fill all required fields correctly.');
    }
  }
}
