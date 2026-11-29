import { Button } from "../components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from "../components/ui/card";

export default function PainelDeEmprestimo({
  emprestimos,
  devolver
}) {
  return (
    <Card className="dark:bg-gray-800">
      <CardHeader>
        <CardTitle className="dark:text-white">
          Meus empréstimos ({emprestimos.length})
        </CardTitle>
      </CardHeader>

      <CardContent>
        {emprestimos.length === 0 ? (
          <p className="text-sm text-gray-500">
            Você ainda não possui empréstimos.
          </p>
        ) : (
          <div className="space-y-3">
            {emprestimos.map((livro) => (
              <div
                key={livro.id}
                className="flex flex-col justify-between gap-2 rounded-lg border p-3 sm:flex-row sm:items-center dark:border-gray-600"
              >
                <div>
                  <p className="font-semibold dark:text-white">
                    {livro.titulo}
                  </p>

                  <p className="text-sm text-gray-500">
                    {livro.autor}
                  </p>
                </div>

                <Button
                  variant="outline"
                  onClick={() => devolver(livro.id)}
                >
                  Devolver
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}