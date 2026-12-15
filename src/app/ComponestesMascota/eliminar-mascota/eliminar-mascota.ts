import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ServicioMascota } from '../../Servicios/servicio-mascota';
import { Respuesta } from '../../Models/Respuesta';
import { Mascota } from '../../Models/Mascota';
import Swal from 'sweetalert2';

@Component({
  imports: [FormsModule],
  selector: 'app-eliminar-mascota',
  styleUrl: './eliminar-mascota.css',
  templateUrl: './eliminar-mascota.html',
})
export class EliminarMascota {
  router = inject(Router);
  service = inject(ServicioMascota);
  respuesta!:Respuesta;
  mascota:Mascota=new Mascota();

  ngOnInit(){
    var aux = localStorage.getItem("mascota");
    this.mascota=JSON.parse(String(aux));
  }

  eliminar(){
    this.service.eliminar(this.mascota.idMascota).subscribe(data =>{
      this.respuesta=data;
      if(this.respuesta.success == true){
        Swal.fire({title:'OK', text:this.respuesta.mensaje.toString(),icon:'success'});
        this.router.navigate(["listarMascotas"])

      }else{
        Swal.fire({title:'Error', text:this.respuesta.mensaje.toString(),icon:'error'});

      }
    })
  }
}
