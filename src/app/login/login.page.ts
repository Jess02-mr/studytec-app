
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import {
  IonContent,
  IonButton,
  IonInput,
  IonItem,
  IonIcon
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  personOutline,
  lockClosedOutline,
  logInOutline,
  schoolOutline
} from 'ionicons/icons';

import { Api } from '../services/api';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonButton,
    IonInput,
    IonItem,
    IonIcon
  ],
})
export class LoginPage {

  private api = inject(Api);
  private router = inject(Router);

  email: string = '';
  password: string = '';
  mensaje: string = '';

  constructor() {
    addIcons({
      personOutline,
      lockClosedOutline,
      logInOutline,
      schoolOutline
    });
  }

  iniciarSesion() {
    if (!this.email || !this.password) {
      this.mensaje = 'Escribe tu correo y contraseña.';
      return;
    }

this.api.iniciarSesion({
  email: this.email,
  password: this.password
}).subscribe({
  next: (respuesta: any) => {
    localStorage.setItem('token', respuesta.token);
    this.router.navigate(['/dashboard']);
  },
  error: () => {
    this.mensaje = 'Correo o contraseña incorrectos.';
  }
});
  }
}