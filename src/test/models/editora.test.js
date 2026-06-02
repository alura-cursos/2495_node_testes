import Editora from "../../models/editora.js";
import { describe, expect, it, jest } from "@jest/globals";

describe("testar as informações enviadas para a editora", () => {
  const objetoEditora = {
    nome: "Gaspar",
    cidade: "Recife",
    email: 'contato@gaspar.com',
  };

  it('testando objeto de envio editora', () => {
    const editora = new Editora(objetoEditora);

    //utilizamos dessa forma para comparar objetos
    expect(editora).toEqual(expect.objectContaining(objetoEditora));
  });

  //utilizando skip para pular esse teste sem precisar comentar ele por completo
  it.skip("testando metodo de salvar informações sem db", () => {
    const editora = new Editora(objetoEditora);
    editora.salvar().then((dados) => {
      expect(dados.nome).toBe("Gaspar");
    });
  });

  it.skip("testando banco de dados asincrono", async () => {
    const editora = new Editora(objetoEditora);
    const dados = editora.salvar();
    const dadosRetornado = await Editora.pegarPeloId((await dados).id);

    expect(dadosRetornado).toEqual(
      expect.objectContaining({
        id: expect.any(Number),
        ...objetoEditora,
        created_at: expect.any(String),
        updated_at: expect.any(String),
      })
    );
  });

  it("fazendo chamada simulada ao banco de dados", async () => {
    const editora = {
      salvar: jest.fn().mockReturnValue({
        id: 10,
        nome: "Gaspar",
        cidade: "Recife",
        email: "contato@gaspar.com",
        created_at: "22-04-09",
        updated_at: "23-11-04",
      }),
    };
    const retorno = editora.salvar();

    expect(retorno).toEqual(
      expect.objectContaining({
        id: expect.any(Number),
        ...objetoEditora,
        created_at: expect.any(String),
        updated_at: expect.any(String),
      });
    );
});
});
