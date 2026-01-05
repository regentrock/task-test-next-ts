import { render, screen, fireEvent } from "@testing-library/react";
import NovaTarefa from "@/components/NovaTarefa";
import { Tarefa } from "@/data/tarefas";

describe("Componente NovaTarefa", () => {
  const tarefasMock: Tarefa[] = [
    { id: 1, titulo: "Tarefa inicial 1" },
    { id: 2, titulo: "Tarefa inicial 2" },
  ];

  it("renderiza as tarefas iniciais", () => {
    render(<NovaTarefa tarefasIniciais={tarefasMock} />);

    expect(screen.getByText("Tarefa inicial 1")).toBeInTheDocument();
    expect(screen.getByText("Tarefa inicial 2")).toBeInTheDocument();
    expect(screen.getByText("Total: 2")).toBeInTheDocument();
  });

  it("adiciona uma nova tarefa ao clicar no botão", () => {
    render(<NovaTarefa tarefasIniciais={[]} />);

    const input = screen.getByPlaceholderText("Nova tarefa");
    const botao = screen.getByText("Adicionar");

    fireEvent.change(input, {
      target: { value: "Nova tarefa de teste" },
    });

    fireEvent.click(botao);

    expect(screen.getByText("Nova tarefa de teste")).toBeInTheDocument();
    expect(screen.getByText("Total: 1")).toBeInTheDocument();
  });

  it("não adiciona tarefa vazia", () => {
    render(<NovaTarefa tarefasIniciais={[]} />);

    const botao = screen.getByText("Adicionar");

    fireEvent.click(botao);

    expect(screen.getByText("Total: 0")).toBeInTheDocument();
  });

  it("remove uma tarefa ao clicar no botão de remover", () => {
    render(<NovaTarefa tarefasIniciais={tarefasMock} />);

    const botoesRemover = screen.getAllByText("✕");

    fireEvent.click(botoesRemover[0]);

    expect(
      screen.queryByText("Tarefa inicial 1")
    ).not.toBeInTheDocument();

    expect(screen.getByText("Total: 1")).toBeInTheDocument();
  });
});
