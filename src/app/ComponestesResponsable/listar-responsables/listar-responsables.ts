import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ServicioResponsable } from '../../Servicios/servicio-responsable';
import { Responsable } from '../../Models/Responsable';
import Swal from 'sweetalert2';

@Component({
  imports: [],
  selector: 'app-listar-responsables',
  styleUrl: './listar-responsables.css',
  templateUrl: './listar-responsables.html',
})
export class ListarResponsables {
  router = inject(Router);
  service = inject(ServicioResponsable);
  responsable!:Responsable[];
  change = inject(ChangeDetectorRef);

  ngOnInit(){
    this.service.listar().subscribe(data => {
      this.responsable=data;
      this.change.detectChanges();
      if(this.responsable == null){
        Swal.fire({title: 'Error', text:"No se encontro resultados", icon:'error'});
      }
    })
  }

  editar(r:Responsable){
    localStorage.setItem("responsable", JSON.stringify(r));
    this.router.navigate(["editarResponsable"]);
  }

  eliminar(r:Responsable){
    localStorage.setItem("responsable", JSON.stringify(r));
    this.router.navigate(["eliminarResponsable"]);
  }
}
