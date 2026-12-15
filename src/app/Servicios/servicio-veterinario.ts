import { HttpClient } from '@angular/common/http';
import { inject, Injectable, Service } from '@angular/core';
import { Veterinaria } from '../Models/Veterinaria';
import { Respuesta } from '../Models/Respuesta';

@Injectable({
  providedIn: 'root'
})
export class ServicioVeterinario {
    http = inject(HttpClient);

    listar(){
        return this.http.get<Veterinaria[]>("http://localhost:9005/veterinarias/listar");
    }

    guardar(v:Veterinaria){
        return this.http.post<Respuesta>("http://localhost:9005/veterinarias/guardar", v);
    }

    editar(v:Veterinaria){
        return this.http.put<Respuesta>("http://localhost:9005/veterinarias/editar",v);
    }

    eliminar(idVeterinaria:number){
        return this.http.get<Respuesta>("http://localhost:9005/veterinarias/eliminar/"+idVeterinaria);

    }

    buscarVeterinaria(idVeterinaria:number){
        return this.http.get<Veterinaria>("http://localhost:9005/veterinarias/buscarId/"+idVeterinaria);
    }


}
