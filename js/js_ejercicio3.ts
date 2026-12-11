const form=document.querySelector<HTMLFormElement>('#lista-form');
const listaDinamica=document.querySelector<HTMLUListElement>('#lista-contenedor');
const listaTitulo= document.querySelector<HTMLElement>('#titulo-lista');

const agregaTarea = (textoTarea :string):void =>{
    
        // Control del título dinámico si es el primer elemento
        if(!listaDinamica || !listaTitulo) return;
        if (listaDinamica.children.length === 0) {
            listaTitulo.textContent = "📋 Mis Tareas Pendientes:";
            listaTitulo.classList.add('has-content');
        }
        //ahora voy a crear los li 
        const nuevoItem=document.createElement('li');
        nuevoItem.innerHTML=`
        <span>${textoTarea}</span>
        <button class="btn-eliminar">❌</button>`;
        //agregamos los item a la lista 
        listaDinamica.appendChild(nuevoItem);

};
const eliminarTarea = (btnEliminar:HTMLElement): void =>{
    if(!listaDinamica || !listaTitulo) return
     const itemAEliminar = btnEliminar.closest('li');
     itemAEliminar?.remove();
     // 3. Si borramos la última tarea y la lista se queda vacía, quitamos el título
     if (listaDinamica.children.length === 0) {
         listaTitulo.textContent = "";
         listaTitulo.classList.remove('has-content');
     }

};
// 3. ORQUESTACIÓN Y ESCUCHA DE EVENTOS (Cláusula de guarda multipágina)
if(form && listaDinamica && listaTitulo){
    form.addEventListener('submit',(event: SubmitEvent):void=>{
        event.preventDefault();//para evitar que la pagina se recargue
        const inputTarea = document.querySelector<HTMLInputElement>('#tarea');
        const nuevaTarea =inputTarea?.value.trim() ?? '';
        if(nuevaTarea){
           agregaTarea(nuevaTarea);
           form.reset();
        }
     
        
    });
    listaDinamica.addEventListener('click', (event: MouseEvent):void => {
        if (event.target instanceof HTMLElement && event.target.classList.contains('btn-eliminar')) {
            eliminarTarea(event.target);
        }
    });
}