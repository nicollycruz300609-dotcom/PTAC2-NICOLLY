import { Button } from "../components/ui/button";

export default function Cabecalho({
  totalEmprestimos,
  temaEscuro,
  alternarTema
}) {
  return (
    <header className="flex flex-col gap-4 border-b pb-5 sm:flex-row sm:items-center sm:justify-between dark:border-gray-700">
      <div>
        <h1 className="text-2xl font-bold text-indigo-700 dark:text-indigo-300">
          Biblioteca Aurora
        </h1>

        <p className="hidden text-sm text-gray-500 sm:inline dark:text-gray-400">
          Seu espaço de leitura e conhecimento
        </p>
      </div>

      <div className="flex items-center gap-3">
        <span className="font-medium">
          {`Empréstimos (${totalEmprestimos})`}
        </span>

        <Button onClick={alternarTema} variant="outline">
          {temaEscuro ? "Tema claro" : "Tema escuro"}
        </Button>
      </div>
    </header>
  );
}