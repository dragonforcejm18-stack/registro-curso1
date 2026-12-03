import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular/lazy';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
})
export class HomePage {
  nombreCurso = '';
  instructor = '';
  duracion: number | null = null;
  cupos: number | null = null;
  mensajeError = '';

  esFormularioValido(): boolean {
    const nombreLimpio = this.nombreCurso.trim();
    const instructorLimpio = this.instructor.trim();
    const duracionNum = Number(this.duracion);
    const cuposNum = Number(this.cupos);

    if (
      nombreLimpio === '' ||
      instructorLimpio === '' ||
      this.duracion === null ||
      this.duracion === undefined ||
      String(this.duracion) === '' ||
      this.cupos === null ||
      this.cupos === undefined ||
      String(this.cupos) === ''
    ) {
      this.mensajeError = 'Todos los campos son obligatorios.';
      return false;
    }

    if (nombreLimpio.length < 5) {
      this.mensajeError = 'El nombre del curso debe tener al menos 5 caracteres.';
      return false;
    }

    if (isNaN(duracionNum) || duracionNum <= 5) {
      this.mensajeError = 'La duración debe ser mayor a 5 horas.';
      return false;
    }

    if (!Number.isInteger(cuposNum) || cuposNum <= 0) {
      this.mensajeError = 'Los cupos deben ser un número entero positivo.';
      return false;
    }

    this.mensajeError = '';
    return true;
  }

  guardarCurso(): void {
    if (!this.esFormularioValido()) {
      return;
    }

    const cursoRegistrado = {
      nombreCurso: this.nombreCurso.trim(),
      instructor: this.instructor.trim(),
      duracionHoras: Number(this.duracion),
      cuposDisponibles: Number(this.cupos),
    };

    console.log('Curso registrado:', cursoRegistrado);
  }
}