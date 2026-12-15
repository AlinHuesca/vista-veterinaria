import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ServicioPropietario } from '../../Servicios/servicio-propietario';
import { Respuesta } from '../../Models/Respuesta';
import { Propietario } from '../../Models/Propietario';
import Swal from 'sweetalert2';

@Component({
  imports: [FormsModule],
  selector: 'app-guardar-propietario',
  styleUrl: './guardar-propietario.css',
  templateUrl: './guardar-propietario.html',
})
export class GuardarPropietario {
  router = inject(Router);
  service = inject(ServicioPropietario);
  respuesta!:Respuesta;
  propietario:Propietario = new Propietario();

  guardar(){
    console.log(this.propietario);
    if(!this.propietario.idPropietario){
      Swal.fire({title:'Error', text: 'El campo idPropietario esta vacio', icon:'error'});
    }else if(!this.propietario.nombrePropietario){
      Swal.fire({title:'Error', text: 'El campo nombre esta vacio', icon:'error'});
    }else if(!this.propietario.direccion){
      Swal.fire({title:'Error', text:'El campo direccion esta vacio', icon:'error'});
    }else if(!this.propietario.contacto){
      Swal.fire({title:'Error', text:'El campo contacto esta vacio', icon:'error'});
    }else{
      this.service.guardar(this.propietario).subscribe(data =>{
        this.respuesta=data;
        if(this.respuesta.success == false){
          Swal.fire({title:'Error', text:this.respuesta.mensaje.toString(), icon:'error'});
        }else{
          Swal.fire({title:'Ok', text:this.respuesta.mensaje.toString(), icon:'success'});
        }
      });
    }
  }







}
