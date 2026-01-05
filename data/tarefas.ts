export type Tarefa = {
  id: number;
  titulo: string;
};

export async function buscarTarefas(): Promise<Tarefa[]> {
  return Promise.resolve([
    { id: 1, titulo: "Estudar Next.js" },
    { id: 2, titulo: "Aprender Testes Unitários" },
  ]);
}
