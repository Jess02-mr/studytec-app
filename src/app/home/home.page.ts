
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonContent,
  IonButton,
  IonIcon
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  schoolOutline,
  bookOutline,
  calendarOutline,
  checkmarkCircleOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonContent, IonButton, IonIcon, RouterLink],
})
export class HomePage {

  constructor() {
    addIcons({
      schoolOutline,
      bookOutline,
      calendarOutline,
      checkmarkCircleOutline
    });
  }
}
