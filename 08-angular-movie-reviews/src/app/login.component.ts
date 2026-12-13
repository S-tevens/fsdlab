import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: `
    <main>
      <h1>Movie Review Login</h1>
      <form (ngSubmit)="login()">
        <input type="email" name="email" [(ngModel)]="email"
          placeholder="Email" required>
        <input type="password" name="password" [(ngModel)]="password"
          placeholder="Password" required minlength="4">
        <button>Login</button>
      </form>
      <p>Demo login: enter any valid email and a password of 4+ characters.</p>
    </main>
  `,
  styles: [`main{max-width:360px;margin:60px auto;font-family:Arial}
    form{display:grid;gap:12px}input,button{padding:11px}`]
})
export class LoginComponent {
  email = '';
  password = '';
  constructor(private router: Router) {}
  login() {
    if (this.email && this.password.length >= 4) this.router.navigate(['/home']);
  }
}
