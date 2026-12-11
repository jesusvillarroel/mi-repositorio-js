export function actualizarPantalla(tiempoFormateado: string):void{
   const tiempoPantalla = document.querySelector<HTMLElement>("#pantalla-tiempo");
   if(!tiempoPantalla) return;
   tiempoPantalla.textContent = tiempoFormateado; 

}
export function actualizarEstadoBotones(estaCorriendo: boolean):void{
    const btnIniciar = document.querySelector<HTMLButtonElement>('[data-accion="iniciar"]');
    const btnPausar = document.querySelector<HTMLButtonElement>('[data-accion="pausar"]');
    if(!btnIniciar || !btnPausar) return;
    btnIniciar.disabled = estaCorriendo;
    btnPausar.disabled = !estaCorriendo;
}