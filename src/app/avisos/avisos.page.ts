
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonInput,
  IonItem,
  IonIcon,
  IonCard,
  IonCardContent
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  notificationsOutline,
  addCircleOutline,
  trashOutline,
  arrowBackOutline,
  checkmarkCircleOutline,
  createOutline,
  saveOutline,
  closeCircleOutline
} from 'ionicons/icons';

import { RouterLink } from '@angular/router';
import { Api } from '../services/api';

@Component({
  selector: 'app-avisos',
  templateUrl: './avisos.page.html',
  styleUrls: ['./avisos.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    IonInput,
    IonItem,
    IonIcon,
    IonCard,
    IonCardContent,
    RouterLink
  ],
})
export class AvisosPage implements OnInit {

  private api = inject(Api);
  private cdr = inject(ChangeDetectorRef);

  token: string = '';

  guardandoAviso = false;
  bloquearDobleEnvio = false;

  minFecha: string = '';
  maxFecha: string = '';

  titulo: string = '';
  descripcion: string = '';
  fecha: string = '';

  editandoId: number | null = null;

  avisos: {
    id: number;
    titulo: string;
    descripcion: string;
    fecha: string;
    completado: boolean;
  }[] = [];

  constructor() {
    addIcons({
      notificationsOutline,
      addCircleOutline,
      trashOutline,
      arrowBackOutline,
      checkmarkCircleOutline,
      createOutline,
      saveOutline,
      closeCircleOutline
    });
  }

  ngOnInit() {
    this.actualizarLimitesFecha();
    this.token = localStorage.getItem('token') || '';

    if (this.token) {
      this.obtenerAvisos();
    }
  }

  ionViewWillEnter() {
    this.actualizarLimitesFecha();
  }

  actualizarLimitesFecha() {
    const anio = new Date().getFullYear();

    this.minFecha = `${anio}-01-01`;
    this.maxFecha = `${anio}-12-31`;
  }

  fechaValida(): boolean {
    const anio = new Date().getFullYear();

    return !!this.fecha &&
      this.fecha >= `${anio}-01-01` &&
      this.fecha <= `${anio}-12-31`;
  }

  obtenerAvisos() {
    this.api.obtenerAvisos(this.token).subscribe({
      next: (respuesta: any) => {
        this.avisos = respuesta.map((aviso: any) => ({
          id: aviso.id,
          titulo: aviso.titulo,
          descripcion: aviso.descripcion || '',
          fecha: aviso.fecha.substring(0, 10),
          completado: aviso.completado
        }));

        this.avisos.sort((a, b) =>
          a.fecha.localeCompare(b.fecha)
        );

        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al obtener avisos:', error);
      }
    });
  }

  agregarAviso() {
    if (this.guardandoAviso || this.bloquearDobleEnvio) {
      return;
    }

    if (this.titulo.trim() === '' || !this.fechaValida()) {
      alert('Completa el título y selecciona una fecha del año actual.');
      return;
    }

    const datos = {
      titulo: this.titulo.trim(),
      descripcion: this.descripcion,
      fecha: this.fecha,
      completado: false
    };

    this.guardandoAviso = true;
    this.bloquearDobleEnvio = true;
    this.cdr.detectChanges();

    this.api.agregarAviso(datos, this.token).subscribe({
      next: () => {
        this.limpiarFormulario();
        this.obtenerAvisos();

        this.guardandoAviso = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al agregar aviso:', error);

        this.guardandoAviso = false;
        this.bloquearDobleEnvio = false;

        this.cdr.detectChanges();

        alert('No se pudo guardar el aviso. Revisa los datos e intenta nuevamente.');
      }
    });
  }

  iniciarEdicion(aviso: any) {
    this.editandoId = aviso.id;
    this.titulo = aviso.titulo;
    this.descripcion = aviso.descripcion;
    this.fecha = aviso.fecha;
  }

  guardarEdicion() {
    if (
      !this.editandoId ||
      this.titulo.trim() === '' ||
      !this.fechaValida()
    ) {
      alert('Completa el título y selecciona una fecha del año actual.');
      return;
    }

    const datos = {
      titulo: this.titulo.trim(),
      descripcion: this.descripcion,
      fecha: this.fecha
    };

    this.api.actualizarAviso(
      this.editandoId,
      datos,
      this.token
    ).subscribe({
      next: () => {
        this.limpiarFormulario();
        this.obtenerAvisos();
      },
      error: (error) => {
        console.error('Error al editar aviso:', error);
      }
    });
  }

  cancelarEdicion() {
    this.limpiarFormulario();
  }

  limpiarFormulario() {
    this.editandoId = null;
    this.titulo = '';
    this.descripcion = '';
    this.fecha = '';

    this.bloquearDobleEnvio = false;
    this.guardandoAviso = false;
  }

  completarAviso(index: number) {
    const aviso = this.avisos[index];

    const datos = {
      completado: !aviso.completado
    };

    this.api.actualizarAviso(aviso.id, datos, this.token).subscribe({
      next: () => {
        this.obtenerAvisos();
      },
      error: (error) => {
        console.error('Error al actualizar aviso:', error);
      }
    });
  }

  eliminarAviso(index: number) {
    const aviso = this.avisos[index];

    this.api.eliminarAviso(aviso.id, this.token).subscribe({
      next: () => {
        this.obtenerAvisos();
      },
      error: (error) => {
        console.error('Error al eliminar aviso:', error);
      }
    });
  }
}
