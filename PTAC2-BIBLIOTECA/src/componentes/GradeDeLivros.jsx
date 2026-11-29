import CartaoDeLivro from "./CartaoDeLivro";

export default function GradeDeLivros({
  livros,
  emprestimos,
  emprestar
}) {
  return (
    <section>
      <h2 className="mb-5 text-xl font-bold">
        Nosso catálogo
      </h2>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
        {livros.map((livro) => (
          <CartaoDeLivro
            key={livro.id}
            livro={livro}
            emprestado={emprestimos.some(
              (item) => item.id === livro.id
            )}
            emprestar={emprestar}
          />
        ))}
      </div>

      {livros.length === 0 && (
        <p className="text-gray-500">
          Nenhum livro encontrado.
        </p>
      )}
    </section>
  );
}