export function obtenerValores(): { num1: string; num2: string } {
  const num1 = document.querySelector<HTMLInputElement>('#primerNumero');
  const num2 = document.querySelector<HTMLInputElement>('#segundoNumero');

  return {
    num1: num1?.value ?? '',
    num2: num2?.value ?? '',
  };
}

export function mostrarResultado(mensaje: string | number, esError: boolean = false): void {
  const resp = document.querySelector<HTMLOutputElement>('#resultado');
  if (!resp) return;

  resp.textContent = String(mensaje);
  resp.classList.toggle('error', esError);
}
