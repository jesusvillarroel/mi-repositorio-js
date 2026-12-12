export interface Tarea{
    readonly id: number;
    texto : string;
    completada : boolean;
}
export function crearTarea(tareas: Tarea[],texto:string):Tarea[]{
    const textoLimpio: string =texto.trim();
    if(textoLimpio ===''){
        return tareas;
    }
    
       const  nuevaTarea :Tarea ={
            id:Date.now(),
            texto:textoLimpio,
            completada:false
        };
   
    return [...tareas, nuevaTarea];
}
export function alternarTarea(tareas:Tarea[],id:number):Tarea[]{
    return tareas.map((tarea) => tarea.id ===id ?{...tarea,completada: !tarea.completada}:tarea);
    
}
export function limpiarCompletadas(tareas:Tarea[]):Tarea[] {
  return tareas.filter((tarea) => !tarea.completada);
}
