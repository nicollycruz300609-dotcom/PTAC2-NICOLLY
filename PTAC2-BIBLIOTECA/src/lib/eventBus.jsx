const ouvintes = new Set();

/**
 * Registra um ouvinte para receber atividades.
 */
export function inscrever(funcao) {
  ouvintes.add(funcao);

  return () => {
    ouvintes.delete(funcao);
  };
}

/**
 * Envia uma atividade para todos os ouvintes.
 */
export function emitir(evento) {
  ouvintes.forEach((funcao) => {
    funcao(evento);
  });
}