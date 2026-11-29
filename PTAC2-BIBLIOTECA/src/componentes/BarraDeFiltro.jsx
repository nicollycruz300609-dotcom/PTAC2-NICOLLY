import { Button } from "../components/ui/button";
import { emitir } from "../lib/eventBus";

export default function BarraDeFiltro({
  generos,
  generoAtivo,
  setGeneroAtivo
}) {
  function selecionarGenero(genero) {
    setGeneroAtivo(genero);

    emitir({
      mensagem: `Filtro aplicado: ${genero}`
    });
  }

  return (
    <section className="flex flex-wrap gap-2">
      {generos.map((genero) => (
        <Button
          key={genero}
          variant={
            generoAtivo === genero
              ? "default"
              : "outline"
          }
          aria-pressed={generoAtivo === genero}
          onClick={() => selecionarGenero(genero)}
        >
          {genero}
        </Button>
      ))}
    </section>
  );
}