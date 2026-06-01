import { Component } from '@angular/core';
import { Router, NavigationExtras } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage {

  usuario: string = '';
  password: string = '';

  constructor(private router: Router) {}

  ingresar() {

    const usuarioValido =
      /^[a-zA-Z0-9]{3,8}$/.test(this.usuario);

    const passwordValida =
      /^\d{4}$/.test(this.password);

    if (!usuarioValido) {
      alert('Usuario inválido');
      return;
    }

    if (!passwordValida) {
      alert('La contraseña debe tener 4 números');
      return;
    }

    const navigationExtras: NavigationExtras = {
      state: {
        usuario: this.usuario
      }
    };

    this.router.navigate(['/home'], navigationExtras);

  }
}