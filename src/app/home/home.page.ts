import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false
})
export class HomePage implements OnInit {

  usuario = '';

  nombre = '';
  apellido = '';
  nivelEducacion = '';
  fechaNacimiento: any;

  animar = false;

  constructor(
    private router: Router,
    private alertController: AlertController
  ) {}

  ngOnInit() {

    const navigation = this.router.getCurrentNavigation();

    if (navigation?.extras.state) {
      this.usuario = navigation.extras.state['usuario'];
    }

  }

  async mostrar() {

    const alert = await this.alertController.create({
      header: 'Su nombre es:',
      message: `
       ${this.nombre}
       ${this.apellido}
      `,
      buttons: ['OK']
    });

    await alert.present();

  }

  limpiar() {

    this.nombre = '';
    this.apellido = '';
    this.nivelEducacion = '';
    this.fechaNacimiento = '';

    this.animar = true;

    setTimeout(() => {
      this.animar = false;
    }, 1000);

  }

}