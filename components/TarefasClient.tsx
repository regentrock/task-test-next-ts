"use client";

import { useState } from "react";
import NovaTarefa from "./NovaTarefa";
import { Tarefa } from "@/lib/tarefas";
import styles from "@/app/page.module.css";

type Props = {
  tarefasIniciais: Tarefa[];
};

export default function TarefasClient({ tarefasIniciais }: Props) {
  const [tarefas, setTarefas] = useState<Tarefa[]>(tarefasIniciais);

  function handleAdicionar(titulo: string) {
    const novaTarefa: Tarefa = {
      id: Date.now(),
      titulo
    };
    setTarefas((prev) => [...prev, novaTarefa]);
  }

  function handleRemover(id: number) {
    setTarefas((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <section className={styles.card}>
      <p className={styles.counter}>Total: {tarefas.length}</p>

      <ul className={styles.list}>
        {tarefas.map((t) => (
          <li key={t.id} className={styles.item}>
            <span>{t.titulo}</span>
            <button
              className={styles.delete}
              onClick={() => handleRemover(t.id)}
              aria-label="Remover tarefa"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>

      <NovaTarefa tarefasIniciais={tarefas} />

    </section>
  );
}
