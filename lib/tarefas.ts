export type Tarefa = {
  id: number;
  titulo: string;
};

let tarefas: Tarefa[] = [
  { id: 1, titulo: "Estudar Next.js" },
  { id: 2, titulo: "Aprender Testes Unitários" }
];

export async function getTarefas(): Promise<Tarefa[]> {
  return Promise.resolve(tarefas);
}

export function adicionarTarefa(titulo: string) {
  tarefas.push({
    id: Date.now(),
    titulo
  });
}
