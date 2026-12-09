//importamos el archivo para generar colores aleatorio
import { generarColorAleatorio } from './utils/color.ts';
//selecciono el boton
const miBoton=document.querySelector<HTMLButtonElement>('#btn-cambiar');

//Descaratamos 'null' antes de usar el boton
if (miBoton){
    miBoton.addEventListener('click',(): void =>{
    document.body.style.backgroundColor=generarColorAleatorio();;
});
}
