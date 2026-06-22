import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Empleado } from '../../models/empleado.model';

@Component({
  selector: 'app-empleado-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './empleado-list.html',
  styleUrls: ['./empleado-list.css'],
})
export class EmpleadoList {
  @Input() empleados: Empleado[] = [];
  @Output() empleadoEliminado = new EventEmitter<number>();
  @Output() empleadoEditado = new EventEmitter<number>();

  eliminar(index: number) {
    this.empleadoEliminado.emit(index);
  }

  editar(index: number) {
    this.empleadoEditado.emit(index);
  }
}
