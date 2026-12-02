import { HttpErrorResponse } from '@angular/common/http';

function falhaDeConexao(erro: HttpErrorResponse): boolean {
  if (erro.status === 0 || [502, 503, 504].includes(erro.status)) {
    return true;
  }
  return erro.status === 500 && (!erro.error || typeof erro.error === 'string');
}

export function mensagemErro(erro: unknown): string {
  if (!(erro instanceof HttpErrorResponse)) {
    return 'Ocorreu um erro inesperado.';
  }
  if (falhaDeConexao(erro)) {
    return 'Não foi possível se comunicar com o servidor. Verifique a conexão e o endereço da API.';
  }
  const mensagem = erro.error?.message;
  if (typeof mensagem === 'string' && mensagem.length > 0) {
    return mensagem;
  }
  switch (erro.status) {
    case 401:
      return 'Sessão expirada ou credenciais inválidas.';
    case 403:
      return 'Você não tem permissão para realizar esta ação.';
    case 404:
      return 'Registro não encontrado.';
    default:
      return 'O servidor não conseguiu processar a requisição.';
  }
}
