import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ServicioResponsable } from '../../Servicios/servicio-responsable';
import { Respuesta } from '../../Models/Respuesta';
import { Responsable } from '../../Models/Responsable';
import Swal from 'sweetalert2';
import { ServicioVeterinario } from '../../Servicios/servicio-veterinario';


@Component({
  imports: [FormsModule],
  selector: 'app-guardar-responsable',
  styleUrl: './guardar-responsable.css',
  templateUrl: './guardar-responsable.html',
})
export class GuardarResponsable {
  router = inject(Router);
  service = inject(ServicioResponsable);
  serviceVeterinaria = inject(ServicioVeterinario);
  respuesta!:Respuesta;
  responsable:Responsable=new Responsable();
  
  veterinarias:any[]=[];

  ngOnInit(){
    this.listarVeterinarias();
  }

  listarVeterinarias(){
      this.serviceVeterinaria.listar().subscribe({
        next: (data) => {
          this.veterinarias = data;
        },
        error: (error) => {
          console.log('Error completo:', error);
          console.log('Respuesta backend:', error.error);

          Swal.fire({
            title: 'Error',
            text: error.error?.mensaje ||
                  'El servicio de veterinarias no está disponible',
            icon: 'error'
          });
        }
    });
  }

  

  guardar(){
    if(!this.responsable.idResponsable){
      Swal.fire({title:'Error', text:'El campo idResponsable esta vacio', icon:'error'});

    }else if(!this.responsable.nombreResponsable){
      Swal.fire({title:'Error', text:'El campo nombre esta vacio', icon:'error'});

    }else if(!this.responsable.contacto){
      Swal.fire({title:'Error', text:'El campo contacto esta vacio', icon:'error'});

    }else{
     this.service.guardar(this.responsable).subscribe({
        next: (data) => {

             console.log('RESPUESTA COMPLETA:', data);
            console.log('SUCCESS:', data.success);
             console.log('MENSAJE:', data.mensaje);

          this.respuesta = data;
          
            if(this.respuesta.success == false){
              Swal.fire({title:'Error', text:this.respuesta.mensaje.toString(), icon: 'error'});
          
            }else{
              Swal.fire({title:'Ok', text:this.respuesta.mensaje.toString(), icon: 'success'});
          
                }
            },
          
            error: (error) => {

            Swal.fire({title:'Error',text: error.error?.mensaje || 'Error al comunicarse con el servidor' ,icon:'error'});
         }
          
      });
    }
  }

}
