"use client";

import { useState } from "react";
import styles from "@/app/page.module.css";
import { Tarefa } from "@/data/tarefas";
import { useContadorDeTarefas } from "@/hooks/useContadorDeTarefas";

type Props = {
  tarefasIniciais: Tarefa[];
};

export default function NovaTarefa({ tarefasIniciais }: Props) {
  const [tarefas, setTarefas] = useState<Tarefa[]>(tarefasIniciais);
  const [novaTarefa, setNovaTarefa] = useState("");

  const total = useContadorDeTarefas(tarefas);

  function adicionar() {
    if (!novaTarefa.trim()) return;

    setTarefas((prev) => [
      ...prev,
      { id: Date.now(), titulo: novaTarefa },
    ]);

    setNovaTarefa("");
  }

  function remover(id: number) {
    setTarefas((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <>
      <p className={styles.subtitle}>Total: {total}</p>

      <ul className={styles.list}>
        {tarefas.map((tarefa) => (
          <li key={tarefa.id} className={styles.item}>
            <span>{tarefa.titulo}</span>

            <button
              onClick={() => remover(tarefa.id)}
              className={styles.remove}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>

      <div className={styles.form}>
        <input
          className={styles.input}
          placeholder="Nova tarefa"
          value={novaTarefa}
          onChange={(e) => setNovaTarefa(e.target.value)}
        />

        <button onClick={adicionar} className={styles.add}>
          Adicionar
        </button>
      </div>
    </>
  );
}
