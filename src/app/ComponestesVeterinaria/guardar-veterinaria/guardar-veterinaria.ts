import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ServicioVeterinario } from '../../Servicios/servicio-veterinario';
import { Respuesta } from '../../Models/Respuesta';
import { Veterinaria } from '../../Models/Veterinaria';
import Swal from 'sweetalert2';

@Component({
  imports: [FormsModule],
  selector: 'app-guardar-veterinaria',
  styleUrl: './guardar-veterinaria.css',
  templateUrl: './guardar-veterinaria.html',
})
export class GuardarVeterinaria {
  router = inject(Router);
  service = inject(ServicioVeterinario);
  respuesta!:Respuesta;
  veterinaria:Veterinaria = new Veterinaria();

  guardar(){
    if(!this.veterinaria.idVeterinaria){
      Swal.fire({title:'Error', text: 'El campo idVeterinaria esta vacio', icon:'error'});
    }else if(!this.veterinaria.nombre){
      Swal.fire({title:'Error', text: 'El campo nombre esta vacio', icon: 'error'});
    }else if(!this.veterinaria.direccion){
      Swal.fire({title:'Error', text: 'El compo direccion esta vacio', icon: 'error'});
    }else if(!this.veterinaria.telefono){
      Swal.fire({title:'Error', text:'El campo telefono esta vacio', icon:'error'});
    }else{
      this.service.guardar(this.veterinaria).subscribe(data => {
        this.respuesta = data;
        if(this.respuesta.success == false){
          Swal.fire({title: 'Error', text:this.respuesta.mensaje.toString(), icon:'error'});
        }else{
          Swal.fire({title: 'Ok', text:this.respuesta.mensaje.toString(), icon:'success'});
        }
      });
    }
  }
}
