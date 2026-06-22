import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Empleado } from '../../models/empleado.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-empleado-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './empleado-form.html',
  styleUrls: ['./empleado-form.css'],
})
export class EmpleadoForm implements OnChanges {
  @Input() empleadoEdicion: Empleado | null = null;
  @Output() empleadoGuardado = new EventEmitter<Empleado>();

  numEmpleado: string = '';
  nombre: string = '';
  correo: string = '';
  telefono: string = '';
  fechaNacimiento: string = '';
  sexo: string = 'Masculino';

  modoEdicion: boolean = false;

  ngOnChanges(changes: SimpleChanges) {
    if (changes['empleadoEdicion'] && changes['empleadoEdicion'].currentValue) {
      const emp = changes['empleadoEdicion'].currentValue;
      this.numEmpleado = emp.numEmpleado;
      this.nombre = emp.nombre;
      this.correo = emp.correo;
      this.telefono = emp.telefono;
      this.fechaNacimiento = emp.fechaNacimiento;
      this.sexo = emp.sexo;
      this.modoEdicion = true;
    }
  }

  guardarDatos() {
    let empleadoFormulario = new Empleado(
      this.numEmpleado,
      this.nombre,
      this.correo,
      this.telefono,
      this.fechaNacimiento,
      this.sexo,
    );
    this.empleadoGuardado.emit(empleadoFormulario);
    this.limpiarFormulario();
  }

  limpiarFormulario() {
    this.numEmpleado = '';
    this.nombre = '';
    this.correo = '';
    this.telefono = '';
    this.fechaNacimiento = '';
    this.sexo = 'Masculino';
    this.modoEdicion = false;
  }
}
