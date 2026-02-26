import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pagina1',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pagina1.html',
  styleUrl: './pagina1.css',
})
export class Pagina1 {

  // --------- PARTE ORIGINAL ----------
  nombre: string = "Camilo";

  CambiarNombre() {
    if (this.nombre === "Camilo") {
      this.nombre = "Maria";
    } else {
      this.nombre = "Camilo";
    }
  }

  // --------- TO DO LIST ----------
  nuevaTarea: string = '';
  tareas: string[] = [];

  agregarTarea() {
    if (this.nuevaTarea.trim() !== '') {
      this.tareas.push(this.nuevaTarea);
      this.nuevaTarea = '';
    }
  }

  eliminarTarea(index: number) {
    this.tareas.splice(index, 1);
  }

}