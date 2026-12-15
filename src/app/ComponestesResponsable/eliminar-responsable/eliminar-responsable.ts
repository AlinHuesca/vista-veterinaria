import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ServicioResponsable } from '../../Servicios/servicio-responsable';
import { Respuesta } from '../../Models/Respuesta';
import { Responsable } from '../../Models/Responsable';
import Swal from 'sweetalert2';

@Component({
  imports: [FormsModule],
  selector: 'app-eliminar-responsable',
  styleUrl: './eliminar-responsable.css',
  templateUrl: './eliminar-responsable.html',
})
export class EliminarResponsable {
  router = inject(Router);
  service = inject(ServicioResponsable);
  respuesta!:Respuesta;
  responsable:Responsable=new Responsable;

  ngOnInit(){
    var aux = localStorage.getItem("responsable");
    if(aux){
      this.responsable = JSON.parse(aux);
    }
  }

  eliminar(){
    this.service.eliminar(this.responsable.idResponsable).subscribe({
      next: (data) =>{
        this.respuesta=data;
        if(this.respuesta.success == true){
          Swal.fire({title:'Ok', text:this.respuesta.mensaje.toString(), icon:'success'});
          this.router.navigate(["listarResponsables"]);
        }else{
          Swal.fire({title:'Error', text:this.respuesta.mensaje.toString(), icon:'error'});
        }
      },

      error:(error) =>{
        Swal.fire({title:'Error', text:this.respuesta.mensaje.toString(), icon:'error'})
      }
      
    });
   }
 

}
