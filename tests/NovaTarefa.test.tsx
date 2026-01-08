import { render, screen, fireEvent } from "@testing-library/react";
import NovaTarefa from "@/components/NovaTarefa";

describe("Componente NovaTarefa", () => {
  it("renderiza input e botão", () => {
    render(<NovaTarefa onAdicionar={jest.fn()} />);

    expect(
      screen.getByPlaceholderText("Nova tarefa")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Adicionar")
    ).toBeInTheDocument();
  });

  it("chama onAdicionar com o texto digitado", () => {
    const mockAdicionar = jest.fn();

    render(<NovaTarefa onAdicionar={mockAdicionar} />);

    const input = screen.getByPlaceholderText("Nova tarefa");
    const botao = screen.getByText("Adicionar");

    fireEvent.change(input, {
      target: { value: "Nova tarefa de teste" },
    });

    fireEvent.click(botao);

    expect(mockAdicionar).toHaveBeenCalledTimes(1);
    expect(mockAdicionar).toHaveBeenCalledWith("Nova tarefa de teste");
  });

  it("não chama onAdicionar se o input estiver vazio", () => {
    const mockAdicionar = jest.fn();

    render(<NovaTarefa onAdicionar={mockAdicionar} />);

    const botao = screen.getByText("Adicionar");
    fireEvent.click(botao);

    expect(mockAdicionar).not.toHaveBeenCalled();
  });

  it("limpa o input após adicionar a tarefa", () => {
    const mockAdicionar = jest.fn();

    render(<NovaTarefa onAdicionar={mockAdicionar} />);

    const input = screen.getByPlaceholderText(
      "Nova tarefa"
    ) as HTMLInputElement;

    fireEvent.change(input, {
      target: { value: "Outra tarefa" },
    });

    fireEvent.click(screen.getByText("Adicionar"));

    expect(input.value).toBe("");
  });
});
