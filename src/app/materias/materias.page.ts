
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonInput,
  IonItem,
  IonCard,
  IonCardContent,
  IonIcon
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  bookOutline,
  addCircleOutline,
  trashOutline,
  arrowBackOutline,
  createOutline,
  saveOutline,
  closeCircleOutline
} from 'ionicons/icons';

import { Api } from '../services/api';

@Component({
  selector: 'app-materias',
  templateUrl: './materias.page.html',
  styleUrls: ['./materias.page.scss'],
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
    IonCard,
    IonCardContent,
    IonIcon
  ],
})
export class MateriasPage {

  private api = inject(Api);

  nombreMateria = '';
  profesor = '';
  grupo = '';
  semestre = '';
  token = '';

  editandoId: number | null = null;

  materias: {
    id: number;
    nombre: string;
    profesor: string;
    grupo: string;
    semestre: string;
  }[] = [];

  constructor() {
    addIcons({
      bookOutline,
      addCircleOutline,
      trashOutline,
      arrowBackOutline,
      createOutline,
      saveOutline,
      closeCircleOutline
    });
  }

  ionViewWillEnter() {
    this.token = localStorage.getItem('token') || '';

    if (this.token) {
      this.obtenerMaterias();
    }
  }

  obtenerMaterias() {
    this.api.obtenerMaterias(this.token).subscribe({
      next: (respuesta: any) => {
        this.materias = respuesta;
      },
      error: (error) => {
        console.error('Error al obtener materias:', error);
      }
    });
  }

  agregarMateria() {
    if (!this.nombreMateria.trim()) {
      return;
    }

    const datos = {
      nombre: this.nombreMateria,
      profesor: this.profesor,
      grupo: this.grupo,
      semestre: this.semestre
    };

    this.api.agregarMateria(datos, this.token).subscribe({
      next: () => {
        this.limpiarFormulario();
        this.obtenerMaterias();
      },
      error: (error) => {
        console.error('Error al agregar materia:', error);
      }
    });
  }

  iniciarEdicion(materia: any) {
    this.editandoId = materia.id;
    this.nombreMateria = materia.nombre;
    this.profesor = materia.profesor || '';
    this.grupo = materia.grupo || '';
    this.semestre = materia.semestre?.toString() || '';
  }

  guardarEdicion() {
    if (this.editandoId === null || !this.nombreMateria.trim()) {
      return;
    }

    const datos = {
      nombre: this.nombreMateria,
      profesor: this.profesor,
      grupo: this.grupo,
      semestre: this.semestre
    };

    this.api.actualizarMateria(this.editandoId, datos, this.token).subscribe({
      next: () => {
        this.cancelarEdicion();
        this.obtenerMaterias();
      },
      error: (error) => {
        console.error('Error al actualizar materia:', error);
      }
    });
  }

  cancelarEdicion() {
    this.editandoId = null;
    this.limpiarFormulario();
  }

  limpiarFormulario() {
    this.nombreMateria = '';
    this.profesor = '';
    this.grupo = '';
    this.semestre = '';
  }

  eliminarMateria(id: number) {
    this.api.eliminarMateria(id, this.token).subscribe({
      next: () => {
        this.obtenerMaterias();
      },
      error: (error) => {
        console.error('Error al eliminar materia:', error);
      }
    });
  }

}
