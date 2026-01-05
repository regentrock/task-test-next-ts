import styles from "./page.module.css";
import { buscarTarefas } from "@/data/tarefas";
import NovaTarefa from "@/components/NovaTarefa";

export default async function Home() {
  const tarefasIniciais = await buscarTarefas();

  return (
    <main className={styles.container}>
      <section className={styles.card}>
        <h1 className={styles.title}>Tarefas</h1>

        {/* Client Component */}
        <NovaTarefa tarefasIniciais={tarefasIniciais} />
      </section>
    </main>
  );
}
