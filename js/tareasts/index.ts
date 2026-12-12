import { crearTarea,alternarTarea,limpiarCompletadas,type Tarea} from './logic.ts';
import { obtenerTextoTarea,renderizarTareas ,limpiarInput} from './ui.ts';
import { obtenerTareas,guardarTareas } from './storage.ts';
export function iniciarTareas():void{
    const contenedor = document.querySelector<HTMLElement>('#app-tareas');
    if (!contenedor) return;

    let tareas:Tarea[] =obtenerTareas();
    renderizarTareas(tareas);
    const form =document.querySelector<HTMLFormElement>('#form-tarea');
    const lista=document.querySelector<HTMLUListElement>('#lista-tareas')
    const btnLimpiar =document.querySelector<HTMLButtonElement>('#btn-limpiar');
    if(!form || !lista || !btnLimpiar) return;
    form.addEventListener('submit',(event:SubmitEvent):void=>{
        event.preventDefault();//para evitar que la pagina se recargue
       const texto =obtenerTextoTarea();
       tareas =crearTarea(tareas,texto);
       guardarTareas(tareas);
       renderizarTareas(tareas);
       limpiarInput();
    });
    lista.addEventListener('change',(e:Event):void=>{
    
       if (e.target instanceof HTMLInputElement && e.target.type === 'checkbox') {

            const li=e.target.closest<HTMLLIElement>('li');
            if(!li) return;
            const id =Number(li.dataset.id);
            if (Number.isNaN(id)) return;
            tareas =alternarTarea(tareas,id);
            guardarTareas(tareas);
            renderizarTareas(tareas);
        }
    });
    btnLimpiar.addEventListener('click',():void =>{
        tareas =limpiarCompletadas(tareas);
        guardarTareas(tareas);
        renderizarTareas(tareas);
    });

}