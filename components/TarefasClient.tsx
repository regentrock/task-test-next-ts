"use client";

import { useState } from "react";
import type { Tarefa } from "@/data/tarefas";
import NovaTarefa from "./NovaTarefa";
import { useContadorDeTarefas } from "@/hooks/useContadorDeTarefas";

type Props = {
  tarefasIniciais: Tarefa[];
};

export default function TarefasClient({ tarefasIniciais }: Props) {
  const [tarefas, setTarefas] = useState<Tarefa[]>(tarefasIniciais);
  const total = useContadorDeTarefas(tarefas);

  function adicionarTarefa(titulo: string) {
    setTarefas((prev) => [
      ...prev,
      { id: Date.now(), titulo },
    ]);
  }

  return (
    <>
      <p>Total de tarefas: {total}</p>

      <NovaTarefa onAdicionar={adicionarTarefa} />

      <ul>
        {tarefas.map((tarefa) => (
          <li key={tarefa.id}>{tarefa.titulo}</li>
        ))}
      </ul>
    </>
  );
}
