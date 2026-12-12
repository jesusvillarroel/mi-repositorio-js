//selecionamos los elementos del html
const contador=document.querySelector<HTMLSpanElement>('#contador-valor');
const btnIncrementar=document.querySelector<HTMLButtonElement>('#btn-incrementar');
let contadorClick : number = 0;
if(contador && btnIncrementar){
    btnIncrementar.addEventListener('click',(): void =>{
    contadorClick++;
    contador.textContent= contadorClick.toString();
});
}
