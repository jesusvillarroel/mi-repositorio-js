/**
 * Estado interno de la aplicación.
 */
interface EstadoBuscador {
  elementos: string[];
  filtroActual: string;
}

const estado: EstadoBuscador = {
  elementos: ['JavaScript', 'TypeScript', 'React', 'Vue', 'Sass', 'Vite', 'HTML', 'CSS'],
  filtroActual: '',
};


// Declaracion  de variables de referencia para el DOM (inicializadas en null)
let $formulario: HTMLFormElement | null = null;
let $inputBuscador: HTMLInputElement | null = null;
let $listaContenedor: HTMLUListElement | null = null;

const renderizarLista = (): void =>{
    if(!$listaContenedor) return;
    const filtro :string = estado.filtroActual.toLowerCase().trim();
    const elementosFiltrados :string[] = estado.elementos.filter(elemento => elemento.toLowerCase().includes(filtro));
    if (elementosFiltrados.length === 0) {
        $listaContenedor.innerHTML = '<li class="search-list__empty">No hay elementos</li>';
        return; // Frena la función aquí
    }

    $listaContenedor.innerHTML = elementosFiltrados
        .map(elemento => `<li class="search-list__item">${elemento}</li>`)
        .join('');
};
const manejarBusqueda = (event: Event): void => {
  if (event.target instanceof HTMLInputElement) {
    estado.filtroActual = event.target.value;
    renderizarLista();
  }
};
const manejarEnvioFormulario = (event:SubmitEvent):void => {
    // Pauta: Usa el método estándar de los eventos para prevenir la acción por defecto.
    event.preventDefault();//para evitar que la pagina se recargue
};
const inicializarBuscador = () =>{
    $formulario= document.querySelector<HTMLFormElement>('#form');
    $inputBuscador =document.querySelector<HTMLInputElement>('#buscador');
    $listaContenedor =document.querySelector<HTMLUListElement>('#lista-elementos');
    if(!$formulario || !$inputBuscador || !$listaContenedor) return;

    renderizarLista();
    $formulario.addEventListener('submit', (event) =>{
       manejarEnvioFormulario(event);
    });
    $inputBuscador.addEventListener('input', (event) =>{
        manejarBusqueda(event);
    });
    
};
inicializarBuscador();