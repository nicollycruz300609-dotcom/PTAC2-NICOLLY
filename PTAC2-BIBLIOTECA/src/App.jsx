import { useState } from "react";

import { livros, generos } from "./data/livros.jsx";
import { emitir } from "./lib/eventBus";

import Cabecalho from "./componentes/cabecalho";
import BarraDeFiltro from "./componentes/BarraDeFiltro";
import GradeDeLivros from "./componentes/GradeDeLivros";
import PainelDeEmprestimo from "./componentes/PainelDeEmprestimo";
import FormularioDeReserva from "./componentes/FormularioDeReserva";
import PainelDeAtividade from "./componentes/PainelDeAtividade";
import Rodape from "./componentes/Rodape";

export default function App() {
  const [generoAtivo, setGeneroAtivo] = useState("Todos");
  const [emprestimos, setEmprestimos] = useState([]);
  const [temaEscuro, setTemaEscuro] = useState(false);

  // Filtra os livros pelo gênero escolhido.
  const livrosFiltrados =
    generoAtivo === "Todos"
      ? livros
      : livros.filter(
          (livro) => livro.genero === generoAtivo
        );

  // Realiza o empréstimo de um livro.
  function emprestar(livro) {
    if (!livro.disponivel) return;

    if (
      emprestimos.some(
        (item) => item.id === livro.id
      )
    ) {
      return;
    }

    setEmprestimos((anteriores) => [
      ...anteriores,
      livro
    ]);

    emitir({
      mensagem: `Livro emprestado: ${livro.titulo}`
    });
  }

  // Realiza a devolução de um livro.
  function devolver(id) {
    const livro = emprestimos.find(
      (item) => item.id === id
    );

    setEmprestimos((anteriores) =>
      anteriores.filter((item) => item.id !== id)
    );

    if (livro) {
      emitir({
        mensagem: `Livro devolvido: ${livro.titulo}`
      });
    }
  }

  // Alterna entre o tema claro e escuro.
  function alternarTema() {
    setTemaEscuro((anterior) => !anterior);
  }

  return (
    <div
      className={
        temaEscuro
          ? "dark min-h-screen bg-gray-950 text-white"
          : "min-h-screen bg-gray-50 text-gray-900"
      }
    >
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">

        <Cabecalho
          totalEmprestimos={emprestimos.length}
          temaEscuro={temaEscuro}
          alternarTema={alternarTema}
        />

        <BarraDeFiltro
          generos={generos}
          generoAtivo={generoAtivo}
          setGeneroAtivo={setGeneroAtivo}
        />

        <GradeDeLivros
          livros={livrosFiltrados}
          emprestimos={emprestimos}
          emprestar={emprestar}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

          <PainelDeEmprestimo
            emprestimos={emprestimos}
            devolver={devolver}
          />

          <FormularioDeReserva />

        </div>

        <PainelDeAtividade />

        <Rodape />

      </main>
    </div>
  );
}