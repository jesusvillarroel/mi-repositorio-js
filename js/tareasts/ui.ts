import { type Tarea } from "./logic.ts";
export function obtenerTextoTarea():string{
    const inputTarea= document.querySelector<HTMLInputElement>('#nueva-tarea');
    return inputTarea?.value ?? '';
}
export function limpiarInput():void{
    const inputTarea= document.querySelector<HTMLInputElement>('#nueva-tarea');
    if (!inputTarea)return;
    inputTarea.value="";
    inputTarea.focus();
}
export function renderizarTareas(tareas:Tarea[]):void{
    const lista= document.querySelector<HTMLUListElement>('#lista-tareas');
    const titulo=document.querySelector<HTMLElement>('#titulo-lista');
    if(!lista || ! titulo)return;
    lista.innerHTML ='';
    if(tareas.length ===0){
        titulo.textContent ="No hay tareas pendientes";
        return;
    }
    titulo.textContent ="Tus tareas:";
    tareas.forEach((tarea) => {
        const nuevoItem =document.createElement('li');
        
        nuevoItem.dataset.id= tarea.id.toString();
        nuevoItem.classList.toggle('completada',tarea.completada);
       
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = tarea.completada;

        const textoSpan = document.createElement('span');
        textoSpan.textContent = tarea.texto;

        nuevoItem.append(checkbox, textoSpan);
        lista.appendChild(nuevoItem);
    });

}