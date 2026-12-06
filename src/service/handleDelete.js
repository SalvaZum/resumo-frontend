import { eliminarResumen } from "../firebase.js";

export const handleDelete = async (id)=>{
   const continuar = confirm('¿Quieres eliminar el resumen?')
   if (!continuar) return

   const borrado = await eliminarResumen(id)
   if(borrado) alert('Se elimino correctamente')
      else alert('No se elimino correctamente')
}  