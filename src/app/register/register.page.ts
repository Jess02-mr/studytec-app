import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonInput,
  IonItem,
  IonLabel,
  IonIcon
} from '@ionic/angular';
import { Api } from '../services/api';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    IonInput,
    IonItem,
    IonLabel,
    IonIcon
  ],
})
export class RegisterPage {

  nombre = '';
  email = '';
  password = '';
  password_confirmation = '';
  mensaje = '';

  constructor(
    private api: Api,
    private router: Router
  ) {}

  registrar() {

    this.mensaje = '';

    if (
      !this.nombre ||
      !this.email ||
      !this.password ||
      !this.password_confirmation
    ) {
      this.mensaje = 'Completa todos los campos.';
      return;
    }

    if (this.password !== this.password_confirmation) {
      this.mensaje = 'Las contraseñas no coinciden.';
      return;
    }

    this.api.registrar({
      name: this.nombre,
      email: this.email,
      password: this.password,
      password_confirmation: this.password_confirmation
    }).subscribe({
      next: () => {
        alert('¡Registro exitoso! Ahora inicia sesión.');
        this.router.navigate(['/login']);
      },
      error: (error) => {
        this.mensaje =
          error.error?.message || 'No se pudo completar el registro.';
      }
    });
  }
}
