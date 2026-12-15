import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('SistemaVeterinaria');
  router = inject(Router);

  mostrarMascotas(){
    this.router.navigate(["listarMascotas"]);
  }

  guardarMascota(){
    this.router.navigate(["guardarMascota"]);
  }

  mostrarVeterinarias(){
    this.router.navigate(["listarVerinarias"]);
  }

  guardarVeterinaria(){
    this.router.navigate(["guardarVeterinaria"]);
  }

  mostrarResponsables(){
    this.router.navigate(["listarResponsables"]);
  }

  guardarResponsable(){
    this.router.navigate(["guardarResponsable"]);
  }

  mostrarPropietarios(){
    this.router.navigate(["listarPropietarios"]);
  }

  guardarPropietario(){
    this.router.navigate(["guardarPropietario"]);
  }
}
