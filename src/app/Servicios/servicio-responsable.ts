import { HttpClient, HttpContext } from '@angular/common/http';
import { inject, Injectable, Service } from '@angular/core';
import { Responsable } from '../Models/Responsable';
import { Respuesta } from '../Models/Respuesta';

@Injectable({
  providedIn: 'root'
})
export class ServicioResponsable {
    http = inject(HttpClient);

    listar(){
        return this.http.get<Responsable[]>("http://localhost:9005/responsables/listar");
    }

    guardar(r:Responsable){
        return this.http.post<Respuesta>("http://localhost:9005/responsables/guardar", r);
    }

    editar(r:Responsable){
        return this.http.put<Respuesta>("http://localhost:9005/responsables/editar", r);
    }

    eliminar(idResponsable:number){
        return this.http.get<Respuesta>("http://localhost:9005/responsables/eliminar/"+idResponsable);
    }

    buscarResponsable(idResponsable:number){
        return this.http.get<Responsable>("http://localhost:9005/responsables/buscarId/"+idResponsable);

    }
}
