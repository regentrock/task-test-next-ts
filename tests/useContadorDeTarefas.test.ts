import { renderHook } from "@testing-library/react";
import { useContadorDeTarefas } from "@/hooks/useContadorDeTarefas";

describe("useContadorDeTarefas", () => {
  it("retorna o número correto de tarefas", () => {
    const tarefas = [
      { id: 1, titulo: "Teste 1" },
      { id: 2, titulo: "Teste 2" },
    ];

    const { result } = renderHook(() =>
      useContadorDeTarefas(tarefas)
    );

    expect(result.current).toBe(2);
  });
});
