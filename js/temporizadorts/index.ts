import { formatearTiempo } from './logic.ts';
import { actualizarPantalla , actualizarEstadoBotones} from './ui.ts';

export function iniciarTemporizador(): void {
  const contenedor = document.querySelector<HTMLElement>('#app-temporizador');
  if (!contenedor) return;
  const botones = contenedor.querySelectorAll<HTMLButtonElement>('[data-accion]');
  let segundos: number=0;
  let intervaloId: ReturnType<typeof setInterval> | null = null;
  actualizarEstadoBotones(false);//para pausar este desabilitado al comenzar el temporizador
  
  function iniciar(){
    if(intervaloId !==null) return; //evita doble intervalo
     actualizarEstadoBotones(true);
     intervaloId= setInterval(() =>{
         segundos++;
         actualizarPantalla(formatearTiempo(segundos));
     },1000);
  }  
   function pausar() {
    if(intervaloId !==null){
       clearInterval(intervaloId);
      intervaloId = null;
    }
   actualizarEstadoBotones(false);
  }

  function reiniciar() {
    if(intervaloId !== null){
    clearInterval(intervaloId);
    intervaloId = null;
    }
    segundos = 0;
    actualizarPantalla(formatearTiempo(0)); // Vuelve a "00:00:00"
    actualizarEstadoBotones(false);
  }    
 // 4. Escuchar los clics y decidir según data-accion
  botones.forEach((boton) => {
    boton.addEventListener('click', ():void => {
      const accion = boton.dataset.accion;

      switch (accion) {
        case 'iniciar':
          iniciar();
          break;
        case 'pausar':
          pausar();
          break;
        case 'reiniciar':
          reiniciar();
          break;
      }
    }); 
    });
} 