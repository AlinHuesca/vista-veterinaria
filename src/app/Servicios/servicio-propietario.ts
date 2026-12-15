import { HttpClient } from '@angular/common/http';
import { inject, Injectable, Service } from '@angular/core';
import { Propietario } from '../Models/Propietario';
import { Respuesta } from '../Models/Respuesta';

@Injectable({
  providedIn: 'root'
})
export class ServicioPropietario {
    http = inject(HttpClient);

    listar(){
        return this.http.get<Propietario[]>("http://localhost:9005/propietarios/listar");
    }

    guardar(p:Propietario){
        return this.http.post<Respuesta>("http://localhost:9005/propietarios/guardar",p);
    }

    editar(p:Propietario){
        return this.http.put<Respuesta>("http://localhost:9005/propietarios/editar",p);
    }

    eliminar(idPropietario:number){
        return this.http.get<Respuesta>("http://localhost:9005/propietarios/eliminar/"+idPropietario);
    }

    buscarPropietario(idPropietario:number){
        return this.http.get<Propietario>("http://localhost:9005/propietarios/buscarPorId/"+idPropietario);

    }

}
