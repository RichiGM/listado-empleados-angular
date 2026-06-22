import { Component } from '@angular/core';
import { Empleado } from './models/empleado.model';
import { Header } from './components/header/header';
import { EmpleadoForm } from './components/empleado-form/empleado-form';
import { EmpleadoList } from './components/empleado-list/empleado-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, EmpleadoForm, EmpleadoList],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  empleados: Empleado[] = [
    new Empleado(
      '1',
      'Ricardo Garnica',
      'ricardog@gmail.com',
      '4776758986',
      '2005-09-21',
      'Masculino',
    ),
  ];

  empleadoAEditar: Empleado | null = null;
  indiceEdicion: number = -1;

  onGuardarEmpleado(empleado: Empleado) {
    if (this.indiceEdicion !== -1) {
      this.empleados[this.indiceEdicion] = empleado;
      this.indiceEdicion = -1;
      this.empleadoAEditar = null;
    } else {
      this.empleados.push(empleado);
    }
  }

  onEditarEmpleado(index: number) {
    this.indiceEdicion = index;
    this.empleadoAEditar = { ...this.empleados[index] };
  }

  onEliminarEmpleado(index: number) {
    this.empleados.splice(index, 1);
  }
}
