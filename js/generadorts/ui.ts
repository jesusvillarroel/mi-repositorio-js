export function obtenerLongitud():string{
    const inputValor= document.querySelector<HTMLInputElement>('#longitud');
    return inputValor?.value ?? '';
}
export function mostrarResultado(mensaje: string, esError: boolean =false):void{
    const resp=document.querySelector<HTMLOutputElement>('#resultado');
    if(!resp)return;
    resp.textContent = mensaje;
    resp.classList.toggle('error',esError);

}