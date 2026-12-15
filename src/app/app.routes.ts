import { Routes } from '@angular/router';
import { ListarVeterinaria } from './ComponestesVeterinaria/listar-veterinaria/listar-veterinaria';
import { GuardarVeterinaria } from './ComponestesVeterinaria/guardar-veterinaria/guardar-veterinaria';
import { EditarVeterinaria } from './ComponestesVeterinaria/editar-veterinaria/editar-veterinaria';
import { EliminarVeterinaria } from './ComponestesVeterinaria/eliminar-veterinaria/eliminar-veterinaria';
import { ListarPropietarios } from './ComponestesPropietario/listar-propietarios/listar-propietarios';
import { GuardarPropietario } from './ComponestesPropietario/guardar-propietario/guardar-propietario';
import { EditarPropietario } from './ComponestesPropietario/editar-propietario/editar-propietario';
import { EliminarPropietario } from './ComponestesPropietario/eliminar-propietario/eliminar-propietario';
import { ListarResponsables } from './ComponestesResponsable/listar-responsables/listar-responsables';
import { EditarResponsable } from './ComponestesResponsable/editar-responsable/editar-responsable';
import { EliminarResponsable } from './ComponestesResponsable/eliminar-responsable/eliminar-responsable';
import { ListarMascota } from './ComponestesMascota/listar-mascota/listar-mascota';
import { GuardarMascota } from './ComponestesMascota/guardar-mascota/guardar-mascota';
import { EditarMascota } from './ComponestesMascota/editar-mascota/editar-mascota';
import { EliminarMascota } from './ComponestesMascota/eliminar-mascota/eliminar-mascota';
import { GuardarResponsable } from './ComponestesResponsable/guardar-responsable/guardar-responsable';

export const routes: Routes = [
    {path:"listarVerinarias", component:ListarVeterinaria},
    {path:"guardarVeterinaria", component:GuardarVeterinaria},
    {path:"editarVeterinaria", component:EditarVeterinaria},
    {path:"eliminarVeterinaria", component:EliminarVeterinaria},

    {path:"listarPropietarios", component:ListarPropietarios},
    {path:"guardarPropietario", component:GuardarPropietario},
    {path:"editarPropietario", component:EditarPropietario},
    {path:"eliminarPropietario", component:EliminarPropietario},

    {path:"listarResponsables", component:ListarResponsables},
    {path:"editarResponsable", component:EditarResponsable},
    {path:"eliminarResponsable", component:EliminarResponsable},
    {path:"guardarResponsable", component:GuardarResponsable},

    {path:"listarMascotas", component:ListarMascota},
    {path:"guardarMascota", component:GuardarMascota},
    {path:"editarMascota", component:EditarMascota},
    {path:"eliminarMascota", component:EliminarMascota}
];
