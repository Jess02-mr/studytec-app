import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonIcon,
  IonCard,
  IonCardContent,
  IonButton
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  bookOutline,
  clipboardOutline,
  calendarOutline,
  notificationsOutline,
  schoolOutline,
  logOutOutline
} from 'ionicons/icons';

import { Api } from '../services/api';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  imports: [
    CommonModule,
    RouterLink,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonIcon,
    IonCard,
    IonCardContent,
    IonButton
  ],
})
export class DashboardPage {

  private api = inject(Api);
  private router = inject(Router);

  constructor() {
    addIcons({
      bookOutline,
      clipboardOutline,
      calendarOutline,
      notificationsOutline,
      schoolOutline,
      logOutOutline
    });
  }

  cerrarSesion() {
    const token = localStorage.getItem('token') || '';

    if (!token) {
      localStorage.removeItem('token');
      this.router.navigate(['/home']);
      return;
    }

    this.api.cerrarSesion(token).subscribe({
      next: () => {
        localStorage.removeItem('token');
        this.router.navigate(['/home']);
      },
      error: () => {
        localStorage.removeItem('token');
        this.router.navigate(['/home']);
      }
    });
  }
}
