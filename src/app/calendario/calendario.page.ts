import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonTitle, IonToolbar, IonButton,
  IonInput, IonItem, IonIcon, IonCard, IonCardContent
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  calendarOutline,
  addCircleOutline,
  trashOutline,
  arrowBackOutline,
  createOutline,
  saveOutline,
  closeCircleOutline
} from 'ionicons/icons';
import { RouterLink } from '@angular/router';
import { Api } from '../services/api';

@Component({
  selector: 'app-calendario',
  templateUrl: './calendario.page.html',
  styleUrls: ['./calendario.page.scss'],
  imports: [
    CommonModule, FormsModule, IonContent, IonHeader, IonTitle,
    IonToolbar, IonButton, IonInput, IonItem, IonIcon,
    IonCard, IonCardContent, RouterLink
  ],
})
export class CalendarioPage implements OnInit {

  private api = inject(Api);
  private cdr = inject(ChangeDetectorRef);

  token: string = '';

  guardandoEvento = false;
  bloquearDobleEnvio = false;

  minFecha: string = '';
  maxFecha: string = '';

  titulo: string = '';
  fecha: string = '';
  descripcion: string = '';

  editandoId: number | null = null;

  eventos: {
    id: number;
    titulo: string;
    fecha: string;
    descripcion: string;
  }[] = [];

  constructor() {
    addIcons({
      calendarOutline,
      addCircleOutline,
      trashOutline,
      arrowBackOutline,
      createOutline,
      saveOutline,
      closeCircleOutline
    });
  }

  ngOnInit() {
    this.actualizarLimitesFecha();
    this.token = localStorage.getItem('token') || '';

    if (this.token) {
      this.obtenerEventos();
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

 obtenerEventos() {
  this.api.obtenerEventos(this.token).subscribe({
    next: (respuesta: any) => {
      this.eventos = respuesta.map((evento: any) => ({
        id: evento.id,
        titulo: evento.titulo,
        fecha: evento.fecha.substring(0, 10),
        descripcion: evento.descripcion || ''
      }));

      this.eventos.sort((a, b) =>
        a.fecha.localeCompare(b.fecha)
      );

      this.cdr.detectChanges();
    },
    error: (error) => {
      console.error('Error al obtener eventos:', error);
    }
  });
}
  agregarEvento() {
  if (this.guardandoEvento || this.bloquearDobleEnvio) {
    return;
  }

  if (this.titulo.trim() === '' || !this.fechaValida()) {
    alert('Completa el título y selecciona una fecha del año actual.');
    return;
  }

  const datos = {
    titulo: this.titulo.trim(),
    fecha: this.fecha,
    descripcion: this.descripcion
  };

  this.guardandoEvento = true;
  this.bloquearDobleEnvio = true;
  this.cdr.detectChanges();

  this.api.agregarEvento(datos, this.token).subscribe({
    next: () => {
      this.limpiarFormulario();
      this.obtenerEventos();

      this.guardandoEvento = false;
      this.cdr.detectChanges();
    },
    error: (error) => {
      console.error('Error al agregar evento:', error);

      this.guardandoEvento = false;
      this.bloquearDobleEnvio = false;

      this.cdr.detectChanges();

      alert('No se pudo guardar el evento. Revisa los datos e intenta nuevamente.');
    }
  });
}
  iniciarEdicion(evento: any) {
    this.editandoId = evento.id;
    this.titulo = evento.titulo;
    this.fecha = evento.fecha;
    this.descripcion = evento.descripcion;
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
      fecha: this.fecha,
      descripcion: this.descripcion
    };

    this.api.actualizarEvento(
      this.editandoId,
      datos,
      this.token
    ).subscribe({
      next: () => {
        this.limpiarFormulario();
        this.obtenerEventos();
      },
      error: (error) => {
        console.error('Error al editar evento:', error);
      }
    });
  }

  cancelarEdicion() {
    this.limpiarFormulario();
  }

  limpiarFormulario() {
    this.editandoId = null;
    this.titulo = '';
    this.fecha = '';
    this.descripcion = '';

    this.bloquearDobleEnvio = false;
    this.guardandoEvento = false;
  }

  eliminarEvento(index: number) {
    const evento = this.eventos[index];

    this.api.eliminarEvento(evento.id, this.token).subscribe({
      next: () => {
        this.obtenerEventos();
      },
      error: (error) => {
        console.error('Error al eliminar evento:', error);
      }
    });
  }
}
