import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ServicioResponsable } from '../../Servicios/servicio-responsable';
import { Respuesta } from '../../Models/Respuesta';
import { Responsable } from '../../Models/Responsable';
import { FormsModule } from '@angular/forms';
import { ServicioVeterinario } from '../../Servicios/servicio-veterinario';
import Swal from 'sweetalert2';

@Component({
  imports: [FormsModule],
  selector: 'app-editar-responsable',
  styleUrl: './editar-responsable.css',
  templateUrl: './editar-responsable.html',
})
export class EditarResponsable {
   router = inject(Router);
   service = inject(ServicioResponsable);
   serviceVeterinaria=inject(ServicioVeterinario);
   respuesta!:Respuesta;
   responsable:Responsable=new Responsable();
   veterinarias:any[]=[];

   ngOnInit(){
    this.listarVeterinarias();

    var aux = localStorage.getItem("responsable");
    this.responsable = JSON.parse(String(aux));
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


    editar(){
      if(!this.responsable.idResponsable){
            Swal.fire({title:'Error', text:'El campo idResponsable esta vacio', icon:'error'});
      
          }else if(!this.responsable.nombreResponsable){
            Swal.fire({title:'Error', text:'El campo nombre esta vacio', icon:'error'});
      
          }else if(!this.responsable.contacto){
            Swal.fire({title:'Error', text:'El campo contacto esta vacio', icon:'error'});
      
          }else{
            this.service.editar(this.responsable).subscribe({
              next: (data) => {
                this.respuesta = data;
      
                if(this.respuesta.success==false){
                  Swal.fire({title:'Error', text:this.respuesta.mensaje.toString(), icon: 'error'});
      
                }else{
                  Swal.fire({title:'Ok', text:this.respuesta.mensaje.toString(), icon: 'success'});
                  this.router.navigate(["listarResponsables"]);
      
                }
              },
      
              error: (error) => {
              Swal.fire({title:'Error',text: error.error?.mensaje || 'Error al comunicarse con el servidor' ,icon:'error'});
            }
      
            });
          }
        }
    }
