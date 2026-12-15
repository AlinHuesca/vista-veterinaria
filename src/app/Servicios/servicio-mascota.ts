import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Mascota } from '../Models/Mascota';
import { Respuesta } from '../Models/Respuesta';

@Service()
export class ServicioMascota {
    http = inject(HttpClient);

    listar(){
        return this.http.get<Mascota[]>("http://localhost:9005/mascotas/listar");
    }

    guardar(m:Mascota){
        return this.http.post<Respuesta>("http://localhost:9005/mascotas/guardar",m);
    }

    editar(m:Mascota){
        return this.http.post<Respuesta>("http://localhost:9005/mascotas/editar",m);
    }

    eliminar(idMascota:number){
        return this.http.get<Respuesta>("http://localhost:9005/mascotas/eliminar/"+idMascota);

    }

    buscarMascota(idMascota:number){
        return this.http.get<Mascota>("http://localhost:9005/mascotas/buscarId/"+idMascota);

    }
}
