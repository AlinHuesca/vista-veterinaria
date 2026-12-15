import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ServicioPropietario } from '../../Servicios/servicio-propietario';
import { Propietario } from '../../Models/Propietario';
import { Respuesta } from '../../Models/Respuesta';
import Swal from 'sweetalert2';

@Component({
  imports: [FormsModule],
  selector: 'app-eliminar-propietario',
  styleUrl: './eliminar-propietario.css',
  templateUrl: './eliminar-propietario.html',
})
export class EliminarPropietario {
  router = inject(Router);
  service = inject(ServicioPropietario);
  respuesta!:Respuesta;
  propietario:Propietario=new Propietario;

  ngOnInit(){
    var aux = localStorage.getItem("propietario")
    if(aux){
      this.propietario = JSON.parse(aux);
    }
  }

  eliminar(){
    this.service.eliminar(this.propietario.idPropietario).subscribe({
      next: (data) => {
        this.respuesta=data;
        if(this.respuesta.success==true){
          Swal.fire({title:'Ok', text:this.respuesta.mensaje.toString(), icon:'success'});
          this.router.navigate(["listarPropietarios"]);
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
