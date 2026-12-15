import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ServicioMascota } from '../../Servicios/servicio-mascota';
import { Mascota } from '../../Models/Mascota';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  imports: [CommonModule],
  selector: 'app-listar-mascota',
  styleUrl: './listar-mascota.css',
  templateUrl: './listar-mascota.html',
})
export class ListarMascota {
  router = inject(Router);
  service = inject(ServicioMascota);
  mascota!:Mascota[];
  change = inject(ChangeDetectorRef);

  ngOnInit(){
      this.service.listar().subscribe(data => { 
        this.mascota = data;
        this.change.detectChanges();
        if(this.mascota == null){
          Swal.fire({title: 'Error', text:"No se encontro resultados", icon:'error'});
        }
      });
    
  }

  editar(m:Mascota){
    localStorage.setItem("mascota", JSON.stringify(m));
    this.router.navigate(["editarMascota"]);
  }

  eliminar(m:Mascota){
    localStorage.setItem("mascota", JSON.stringify(m));
    this.router.navigate(["eliminarMascota"]);

  }


}
