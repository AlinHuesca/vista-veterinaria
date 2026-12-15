import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ServicioPropietario } from '../../Servicios/servicio-propietario';
import { Propietario } from '../../Models/Propietario';
import Swal from 'sweetalert2';

@Component({
  imports: [CommonModule],
  selector: 'app-listar-propietarios',
  styleUrl: './listar-propietarios.css',
  templateUrl: './listar-propietarios.html',
})
export class ListarPropietarios {
  router = inject(Router);
  service = inject(ServicioPropietario);
  propietario!:Propietario[];
  change = inject(ChangeDetectorRef);


  ngOnInit(){
    this.service.listar().subscribe(data => {
      this.propietario=data;
      this.change.detectChanges();
      if(this.propietario == null){
        Swal.fire({title: 'Error', text:"No se encontro resultados", icon:'error'});
      }
    })
  }

  editar(p:Propietario){
    localStorage.setItem("propietario", JSON.stringify(p));
    this.router.navigate(["editarPropietario"]);
  }

  eliminar(p:Propietario){
    localStorage.setItem("propietario", JSON.stringify(p));
    this.router.navigate(["eliminarPropietario"]);

  }

}
