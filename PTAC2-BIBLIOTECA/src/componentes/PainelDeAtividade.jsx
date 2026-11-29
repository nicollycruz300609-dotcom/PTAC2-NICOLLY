import { useState } from "react";

import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from "../components/ui/card";

import { emitir } from "../lib/eventBus";

export default function FormularioDeReserva() {
  const [email, setEmail] = useState("");
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  function enviarReserva(evento) {
    evento.preventDefault();

    const emailLimpo = email.trim();
    const posicaoArroba = emailLimpo.indexOf("@");

    const emailValido =
      posicaoArroba > 0 &&
      emailLimpo.indexOf(".", posicaoArroba) > posicaoArroba + 1 &&
      emailLimpo.indexOf(".") < emailLimpo.length - 1;

    if (!emailValido) {
      setErro("Digite seu e-mail para continuar.");
      setSucesso("");
      return;
    }

    setErro("");
    setSucesso("Reserva registrada com sucesso!");

    emitir({
      mensagem: `Reserva enviada para: ${emailLimpo}`
    });

    setEmail("");
  }

  return (
    <Card className="dark:bg-gray-800">
      <CardHeader>
        <CardTitle className="dark:text-white">
          Reserva por e-mail
        </CardTitle>
      </CardHeader>

      <CardContent>
        <form
          noValidate
          onSubmit={enviarReserva}
          className="space-y-3"
        >
          <label
            htmlFor="email"
            className="text-sm font-medium"
          >
            Digite seu e-mail:
          </label>

          <Input
            id="email"
            type="email"
            placeholder="exemplo@email.com"
            value={email}
            onChange={(evento) => {
              setEmail(evento.target.value);
              setErro("");
              setSucesso("");
            }}
          />

          {erro && (
            <p className="text-sm text-red-500">
              {erro}
            </p>
          )}

          {sucesso && (
            <p className="text-sm text-green-600">
              {sucesso}
            </p>
          )}

          <Button
            type="submit"
            className="w-full hover:bg-indigo-700"
          >
            Reservar
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}