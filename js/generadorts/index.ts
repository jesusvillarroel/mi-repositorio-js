import { validarLongitud, generarContrasena } from './logic.ts';
import { obtenerLongitud, mostrarResultado } from './ui.ts';

export function iniciarGenerador():void {
  const contenedor = document.querySelector<HTMLElement>('#app-generador');
  if (!contenedor) return;

  const boton = contenedor.querySelector<HTMLButtonElement>('[data-generar]');
   if (!boton) return;
  boton.addEventListener('click', ():void => {
    const valorTexto: string = obtenerLongitud();
    const error:string | null = validarLongitud(valorTexto);

    if (error !== null) {
      mostrarResultado(error, true);
      return;
    }

    const contrasena = generarContrasena(Number(valorTexto));
    mostrarResultado(contrasena, false);
  });
}
