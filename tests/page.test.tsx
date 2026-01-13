import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

describe("Página principal", () => {
  it("renderiza tarefas e contador", async () => {
    const Page = await Home();
    render(Page);

    expect(screen.getByText("Lista de Tarefas")).toBeInTheDocument();
    expect(screen.getByText("Estudar Next.js")).toBeInTheDocument();
    expect(screen.getByText("Aprender Testes Unitários")).toBeInTheDocument();
    expect(screen.getByText(/Total de tarefas:/)).toBeInTheDocument();

  });
});
