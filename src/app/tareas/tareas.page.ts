
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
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
  IonIcon,
  IonCard,
  IonCardContent,
  IonSelect,
  IonSelectOption
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  clipboardOutline,
  addCircleOutline,
  trashOutline,
  arrowBackOutline,
  checkmarkCircleOutline,
  timeOutline,
  createOutline,
  saveOutline,
  closeCircleOutline
} from 'ionicons/icons';

import { Api } from '../services/api';

@Component({
  selector: 'app-tareas',
  templateUrl: './tareas.page.html',
  styleUrls: ['./tareas.page.scss'],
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
    IonSelect,
    IonSelectOption,
    RouterLink
  ],
})
export class TareasPage implements OnInit {

  private api = inject(Api);
  private cdr = inject(ChangeDetectorRef);

  token = '';

  guardandoTarea = false;
  bloquearDobleEnvio = false;

  minFecha = '';
  maxFecha = '';

  titulo = '';
  descripcion = '';
  fechaEntrega = '';
  materiaId: number | null = null;

  editandoId: number | null = null;

  materias: any[] = [];
  tareas: any[] = [];

  constructor() {
    addIcons({
      clipboardOutline,
      addCircleOutline,
      trashOutline,
      arrowBackOutline,
      checkmarkCircleOutline,
      timeOutline,
      createOutline,
      saveOutline,
      closeCircleOutline
    });
  }

  ngOnInit() {
    this.actualizarLimitesFecha();

    this.token = localStorage.getItem('token') || '';

    if (this.token) {
      this.obtenerMaterias();
      this.obtenerTareas();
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
    const fecha = String(this.fechaEntrega || '').trim();
    const anioActual = new Date().getFullYear();

    const coincidencia = fecha.match(/^(\d{4})-(\d{2})-(\d{2})$/);

    if (!coincidencia) {
      return false;
    }

    const anio = Number(coincidencia[1]);
    const mes = Number(coincidencia[2]);
    const dia = Number(coincidencia[3]);

    const comprobacion = new Date(anio, mes - 1, dia);

    return (
      anio === anioActual &&
      comprobacion.getFullYear() === anio &&
      comprobacion.getMonth() === mes - 1 &&
      comprobacion.getDate() === dia
    );
  }

  obtenerMaterias() {
    this.api.obtenerMaterias(this.token).subscribe({
      next: (respuesta: any) => {
        this.materias = respuesta;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al obtener materias:', error);
      }
    });
  }

  obtenerTareas() {
    this.api.obtenerTareas(this.token).subscribe({
      next: (respuesta: any) => {

        this.tareas = respuesta.map((tarea: any) => ({
          id: tarea.id,
          materiaId: tarea.materia_id,
          materiaNombre: tarea.materia?.nombre || '',
          titulo: tarea.titulo,
          descripcion: tarea.descripcion || '',
          fechaEntrega: tarea.fecha_entrega?.substring(0, 10),
          estado: tarea.estado === 'terminada'
            ? 'Terminada'
            : 'Pendiente'
        }));

        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al obtener tareas:', error);
      }
    });
  }

  agregarTarea() {

    if (this.guardandoTarea || this.bloquearDobleEnvio) {
      return;
    }

    const titulo = String(this.titulo || '').trim();

    if (!titulo) {
      alert('Escribe el título de la tarea.');
      return;
    }

    if (this.materiaId === null || this.materiaId === undefined) {
      alert('Selecciona una materia.');
      return;
    }

    if (!this.fechaValida()) {
      alert('Selecciona una fecha válida del año actual.');
      return;
    }

    const datos = {
      materia_id: Number(this.materiaId),
      titulo: titulo,
      descripcion: this.descripcion,
      fecha_entrega: this.fechaEntrega,
      estado: 'pendiente'
    };

    this.guardandoTarea = true;
    this.bloquearDobleEnvio = true;
    this.cdr.detectChanges();

    this.api.agregarTarea(datos, this.token).subscribe({

      next: () => {

        this.limpiarFormulario();

        this.guardandoTarea = false;

        this.obtenerTareas();

        this.cdr.detectChanges();
      },

      error: (error) => {

        console.error('Error al agregar tarea:', error);
        console.error('Respuesta del servidor:', error.error);
        console.error('Código HTTP:', error.status);

        this.guardandoTarea = false;
        this.bloquearDobleEnvio = false;

        this.cdr.detectChanges();

        alert(
          'Error al guardar: ' +
          (error.error?.message || 'No se pudo conectar con el servidor.')
        );
      }

    });
  }

  iniciarEdicion(tarea: any) {
    this.editandoId = tarea.id;
    this.titulo = tarea.titulo;
    this.descripcion = tarea.descripcion;
    this.fechaEntrega = tarea.fechaEntrega;
    this.materiaId = tarea.materiaId;
  }

  guardarEdicion() {

    if (this.editandoId === null) {
      return;
    }

    if (!String(this.titulo || '').trim()) {
      alert('Escribe el título de la tarea.');
      return;
    }

    if (this.materiaId === null || this.materiaId === undefined) {
      alert('Selecciona una materia.');
      return;
    }

    if (!this.fechaValida()) {
      alert('Selecciona una fecha válida del año actual.');
      return;
    }

    const datos = {
      materia_id: Number(this.materiaId),
      titulo: this.titulo.trim(),
      descripcion: this.descripcion,
      fecha_entrega: this.fechaEntrega
    };

    this.api.actualizarTarea(
      this.editandoId,
      datos,
      this.token
    ).subscribe({

      next: () => {
        this.limpiarFormulario();
        this.obtenerTareas();
      },

      error: (error) => {
        console.error('Error al actualizar tarea:', error);
        alert('No se pudieron guardar los cambios.');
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
  this.fechaEntrega = '';
  this.materiaId = null;

  this.bloquearDobleEnvio = false;
  this.guardandoTarea = false;
}

  cambiarEstado(index: number) {
    const tarea = this.tareas[index];

    const nuevoEstado =
      tarea.estado === 'Pendiente' ? 'terminada' : 'pendiente';

    this.api.actualizarTarea(
      tarea.id,
      { estado: nuevoEstado },
      this.token
    ).subscribe({

      next: () => {
        this.obtenerTareas();
      },

      error: (error) => {
        console.error('Error al cambiar estado:', error);
      }

    });
  }

  eliminarTarea(index: number) {
    const tarea = this.tareas[index];

    this.api.eliminarTarea(tarea.id, this.token).subscribe({

      next: () => {
        this.obtenerTareas();
      },

      error: (error) => {
        console.error('Error al eliminar tarea:', error);
      }

    });
  }

}
