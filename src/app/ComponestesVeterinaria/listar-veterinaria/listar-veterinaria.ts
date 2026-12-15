import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ServicioVeterinario } from '../../Servicios/servicio-veterinario';
import { Veterinaria } from '../../Models/Veterinaria';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-listar-veterinaria',
  styleUrl: './listar-veterinaria.css',
  templateUrl: './listar-veterinaria.html',
})
export class ListarVeterinaria {
  router = inject(Router);
  service= inject(ServicioVeterinario);
  veterinaria!:Veterinaria[];
  change = inject(ChangeDetectorRef);

  ngOnInit(){
    this.service.listar().subscribe(data => {
      this.veterinaria=data;
      this.change.detectChanges();
      if(this.veterinaria == null){
        Swal.fire({title: 'Error', text:"No se encontro resultados", icon:'error'});
      }
    })
  }

  editar(v:Veterinaria){
    localStorage.setItem("veterinaria", JSON.stringify(v));
    this.router.navigate(["editarVeterinaria"]);
  }

  eliminar(v:Veterinaria){
    localStorage.setItem("veterinaria", JSON.stringify(v));
    this.router.navigate(["eliminarVeterinaria"]);

  }
}
