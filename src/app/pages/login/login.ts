import { Component } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { Register } from '../../components/register/register';

@Component({
  selector: 'app-login',
  imports: [Navbar, Register],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  register = false;
  
  showRegister() {
    if (this.register) {
      this.register = false;
      return;
    }
    this.register = true;
  }

  closeRegister() {
    this.register = false;
  }
}
