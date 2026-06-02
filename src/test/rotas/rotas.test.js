import request from 'supertest';
import { describe, expect, jest } from '@jest/globals';
import app from '../../app';

// eslint-disable-next-line no-unused-vars
let server;

beforeEach(() => {
  const porta = 3000;
  server = app.listen(porta);
});

afterEach(() => {
  server.close();
});

describe('Testando rota de editoras', () => {
  it('não deve passar um objeto vazio ao fazer o envio para a rota de editora', async () => {
    await request(app)
      .post('/editoras')
      .send({})
      .expect(400);
  });
});

describe('Testando as rotas Crud', () => {
  it('testando a rota GET', async () => {
    const response = await request(app).get('/editoras').set('Accept', 'application/json') // quando quero testar o cabeçalho eu utilizo set
      .expect('content-type', /json/)
      .expect(200);

    expect(response.body[0].email).toEqual('e@e.com');
  });

  let idResponse;
  it('Testando a rota POST', async () => {
    const response = await request(app)
      .post('/editoras')
      .send({
        nome: 'CDC',
        cidade: 'São Paulo',
        email: 's@s.com',
      }).expect(201);
    idResponse = response.body.content.id;
  });

  it('Testando a Rota GET POR ID', async () => {
    await request(app)
      .get(`/editoras/${idResponse}`)
      .expect(200);
  });

  test.each([
    ['nome', { nome: 'CDC' }],
    ['cidade', { cidade: 'São Paulo' }],
    ['email', { email: 's@s.com' }],
  ])('Deve atualizar o campo de %s de editora e retorno 204', async (chave, params) => {
    const requisicao = { request };
    const spy = jest.spyOn(requisicao, 'request');
    await requisicao.request(app)
      .put(`/editoras/${idResponse}`)
      .send(params)
      .expect(204);

    expect(spy).toHaveBeenCalled();
  });

  it('Testando a Rota DELETE', async () => {
    await request(app)
      .delete(`/editoras/${idResponse}`)
      .expect(200);
  });
});
