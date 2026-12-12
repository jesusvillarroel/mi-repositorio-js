import { contarPalabras, contarCaracteres } from './logic.ts';
import { obtenerTexto, actualizarEstadisticas } from './ui.ts';

export function iniciarContadorPalabras():void {
  const contenedor = document.querySelector<HTMLElement>('#app-contador-palabras');
  if (!contenedor) return;

  const textarea = contenedor.querySelector<HTMLTextAreaElement>('#texto-entrada');
  if(!textarea) return;
  textarea.addEventListener('input', ():void => {
    const texto = obtenerTexto();
    const totalPalabras = contarPalabras(texto);
    const totalCaracteres = contarCaracteres(texto);

    actualizarEstadisticas(totalPalabras, totalCaracteres);
  });
}
