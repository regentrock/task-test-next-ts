import styles from "./page.module.css";
import { buscarTarefas } from "@/data/tarefas";
import TarefasClient from "@/components/TarefasClient";

export default async function Home() {
  const tarefasIniciais = await buscarTarefas();

  return (
    <main className={styles.container}>
      <section className={styles.card}>
        <h1 className={styles.title}>Lista de Tarefas</h1>

        <TarefasClient tarefasIniciais={tarefasIniciais} />
      </section>
    </main>
  );
}
