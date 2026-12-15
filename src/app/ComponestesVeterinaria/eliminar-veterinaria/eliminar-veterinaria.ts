import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ServicioVeterinario } from '../../Servicios/servicio-veterinario';
import { Respuesta } from '../../Models/Respuesta';
import { Veterinaria } from '../../Models/Veterinaria';
import Swal from 'sweetalert2';

@Component({
  imports: [FormsModule],
  selector: 'app-eliminar-veterinaria',
  styleUrl: './eliminar-veterinaria.css',
  templateUrl: './eliminar-veterinaria.html',
})
export class EliminarVeterinaria {
  router = inject(Router);
  service = inject(ServicioVeterinario);
  respuesta!:Respuesta;
  veterinaria:Veterinaria=new Veterinaria;

  ngOnInit(){
    var aux = localStorage.getItem("veterinaria");
    if(aux){
      this.veterinaria = JSON.parse(aux);

    }
  }

  eliminar(){
    this.service.eliminar(this.veterinaria.idVeterinaria).subscribe({
      next: (data) =>{
        this.respuesta=data;
        if(this.respuesta.success==true){
          Swal.fire({title:'Ok', text:this.respuesta.mensaje.toString(),icon:'success'});
          this.router.navigate(["listarVerinarias"]);
        }else{
          Swal.fire({title:'Error', text:this.respuesta.mensaje.toString(), icon:'error'});
        }
      },

       error:(error) =>{
        Swal.fire({title:'Error', text:this.respuesta.mensaje.toString(), icon:'error'});
      }
    });
  }
}


