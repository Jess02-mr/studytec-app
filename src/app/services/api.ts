import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Api {

  private http = inject(HttpClient);

  apiUrl = 'http://127.0.0.1:8000/api';

  // Registrar usuario
  registrar(datos: any) {
    return this.http.post(`${this.apiUrl}/register`, datos);
  }

  // Iniciar sesión
  iniciarSesion(datos: any) {
    return this.http.post(`${this.apiUrl}/login`, datos);
  }

  // Obtener materias
  obtenerMaterias(token: string) {
    return this.http.get(`${this.apiUrl}/materias`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  // Agregar materia
  agregarMateria(datos: any, token: string) {
    return this.http.post(`${this.apiUrl}/materias`, datos, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  // Actualizar materia
  actualizarMateria(id: number, datos: any, token: string) {
    return this.http.put(`${this.apiUrl}/materias/${id}`, datos, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  // Eliminar materia
  eliminarMateria(id: number, token: string) {
    return this.http.delete(`${this.apiUrl}/materias/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  // Obtener tareas
  obtenerTareas(token: string) {
    return this.http.get(`${this.apiUrl}/tareas`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  // Agregar tarea
  agregarTarea(datos: any, token: string) {
    return this.http.post(`${this.apiUrl}/tareas`, datos, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  // Actualizar tarea
  actualizarTarea(id: number, datos: any, token: string) {
    return this.http.put(`${this.apiUrl}/tareas/${id}`, datos, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  // Eliminar tarea
  eliminarTarea(id: number, token: string) {
    return this.http.delete(`${this.apiUrl}/tareas/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  // Obtener eventos
  obtenerEventos(token: string) {
    return this.http.get(`${this.apiUrl}/eventos`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  // Agregar evento
  agregarEvento(datos: any, token: string) {
    return this.http.post(`${this.apiUrl}/eventos`, datos, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  // Actualizar evento
  actualizarEvento(id: number, datos: any, token: string) {
    return this.http.put(`${this.apiUrl}/eventos/${id}`, datos, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  // Eliminar evento
  eliminarEvento(id: number, token: string) {
    return this.http.delete(`${this.apiUrl}/eventos/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  // Obtener avisos
  obtenerAvisos(token: string) {
    return this.http.get(`${this.apiUrl}/avisos`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  // Agregar aviso
  agregarAviso(datos: any, token: string) {
    return this.http.post(`${this.apiUrl}/avisos`, datos, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  // Actualizar aviso
  actualizarAviso(id: number, datos: any, token: string) {
    return this.http.put(`${this.apiUrl}/avisos/${id}`, datos, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  // Eliminar aviso
  eliminarAviso(id: number, token: string) {
    return this.http.delete(`${this.apiUrl}/avisos/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  // Cerrar sesión
  cerrarSesion(token: string) {
    return this.http.post(`${this.apiUrl}/logout`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }
}
