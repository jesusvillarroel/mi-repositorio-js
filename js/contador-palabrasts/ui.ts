export function obtenerTexto():string{
    const parrafo= document.querySelector<HTMLTextAreaElement>('#texto-entrada');
     return parrafo?.value ?? '';
}
export function actualizarEstadisticas(totalPalabras: number, totalCaracteres: number):void{
    const palabras= document.querySelector<HTMLOutputElement>('#contador-palabras');
    const caracteres= document.querySelector<HTMLOutputElement>('#contador-caracteres');
   if(palabras !== null && caracteres !== null){
    palabras.textContent=totalPalabras.toString();
    caracteres.textContent=totalCaracteres.toString();
   } 


}