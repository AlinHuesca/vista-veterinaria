import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ServicioMascota } from '../../Servicios/servicio-mascota';
import { ServicioPropietario } from '../../Servicios/servicio-propietario';
import { ServicioResponsable } from '../../Servicios/servicio-responsable';
import { Respuesta } from '../../Models/Respuesta';
import { Mascota } from '../../Models/Mascota';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  imports: [FormsModule],
  selector: 'app-editar-mascota',
  styleUrl: './editar-mascota.css',
  templateUrl: './editar-mascota.html',
})
export class EditarMascota {
  router = inject(Router);
  service = inject(ServicioMascota);
  servicePropietario = inject(ServicioPropietario);
  serviceResponsable = inject(ServicioResponsable);
  respuesta!:Respuesta;
  mascota:Mascota=new Mascota();

  responsables:any[]=[];
  propietarios:any[]=[];

  ngOnInit(){
    this.listarPropietarios();
    this.listarResponsable();

    var aux = localStorage.getItem("mascota");
    this.mascota = JSON.parse(String(aux));
  }

  listarResponsable(){
    this.serviceResponsable.listar().subscribe({
      next: (data) => {
        this.responsables = data;
      },
      error: (error) => {
        console.log('Error completo:', error);
        console.log('Respuesta backend:', error.error);

        Swal.fire({title: 'Error', text: error.error?.mensaje || 'El servicio de responsables no esta disponible', icon: 'error'});
      }
      
    });
  }

  listarPropietarios(){
    this.servicePropietario.listar().subscribe({
      next:(data) =>{
        this.propietarios = data;
      },
      error: (error) => {
        console.log('Error completo:', error);
        console.log('Respuesta backend:', error.error);
        Swal.fire({title: 'Error', text: error.error?.mensaje || 'El servicio de propietarios no esta disponible', icon: 'error'});
      }
    });
  }

  editar(){
    if(!this.mascota.idMascota){
      Swal.fire({title:'Error', text:'El campo idMascota esta vacio', icon:'error'});

    }else if(!this.mascota.nombreMascota){
      Swal.fire({title:'Error', text:'El campo nombre mascota esta vacio', icon:'error'});

    }else if(!this.mascota.raza){
      Swal.fire({title:'Error', text:'El campo raza esta vacio', icon:'error'});
    }else if(!this.mascota.edad){
      Swal.fire({title:'Error', text:'El campo edad esta vacio', icon:'error'});

    }else if(!this.mascota.razonVisita){
      Swal.fire({title:'Error', text:'El campo razon visita esta vacio', icon:'error'});

    }else{
      this.service.editar(this.mascota).subscribe({
        next: (data) => {
          this.respuesta = data;
      
          if(this.respuesta.success==false){
            Swal.fire({title:'Error', text:this.respuesta.mensaje.toString(), icon: 'error'});
      
          }else{
            Swal.fire({title:'Ok', text:this.respuesta.mensaje.toString(), icon: 'success'});
      
            }
        },

          error: (error) => {
          Swal.fire({title:'Error',text: error.error?.mensaje ,icon:'error'});
        }
        });      
    }    
  }

}
