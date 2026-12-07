export type Perfil = 'CHEFE_SECAO' | 'ELEITOR' | 'CANDIDATO';

export type StatusEleicao = 'AGENDADA' | 'ABERTA' | 'ENCERRADA';

export interface LoginRequest {
  username: string;
  senha: string;
}

export interface LoginResponse {
  token: string;
  tipo: string;
  perfis: Perfil[];
  nome: string;
}

export interface Sessao {
  token: string;
  nome: string;
  username: string;
  perfis: Perfil[];
}

export interface Usuario {
  id: number;
  nome: string;
  cpf: string;
  username: string;
  perfis: Perfil[];
  ativo: boolean;
}

export interface UsuarioUpdateSelfRequest {
  username: string;
  novaSenha: string;
}

export interface ChefeUpdateSelfRequest {
  nome: string;
  cpf: string;
  username: string;
  novaSenha: string;
}

export interface CriarChefeSecaoRequest {
  nome: string;
  cpf: string;
  username: string;
  senha: string;
}

export interface Cargo {
  id: number;
  nome: string;
}

export interface Partido {
  id: number;
  nome: string;
  sigla: string;
  numero: number;
}

export interface PartidoRequest {
  nome: string;
  sigla: string;
  numero: number;
}

export interface Eleicao {
  id: number;
  descricao: string;
  dataEleicao: string;
  turno: number;
  horarioAbertura: string;
  horarioEncerramento: string;
  status: StatusEleicao;
}

export interface EleicaoRequest {
  descricao: string;
  dataEleicao: string;
  turno: number;
  horarioAbertura: string;
  horarioEncerramento: string;
}

export interface Eleitor {
  idUsuario: number;
  nome: string;
  cpf: string;
  username: string;
  tituloEleitor: string;
  zona: string;
  secao: string;
}

export interface EleitorRequest {
  nome: string;
  cpf: string;
  username: string;
  senha: string;
  tituloEleitor: string;
  zona: string;
  secao: string;
}

export interface Candidato {
  idUsuario: number;
  nome: string;
  numeroEleitoral: number;
  partidoSigla: string;
  cargoNome: string;
  idEleicao: number;
  cpf: string;
  username: string;
  idPartido: number;
  idCargo: number;
}

export interface CandidatoRequest {
  nome: string;
  cpf: string;
  username: string;
  senha: string;
  numeroEleitoral: number;
  idPartido: number;
  idCargo: number;
  idEleicao: number;
}

export interface VotoRequest {
  idEleicao: number;
  idCargo: number;
  idCandidato: number;
}

export interface VotoConfirmacao {
  mensagem: string;
  cargo: string;
  dataHora: string;
}

export interface ApuracaoCandidato {
  idCandidato: number;
  nomeCandidato: string;
  numeroEleitoral: number;
  partidoSigla: string;
  totalVotos: number;
}

export interface ApuracaoCargo {
  idCargo: number;
  nomeCargo: string;
  candidatos: ApuracaoCandidato[];
}

export interface ResultadoFinalCargo {
  idCargo: number;
  nomeCargo: string;
  empate: boolean;
  maisVotado: ApuracaoCandidato | null;
  empatados: ApuracaoCandidato[];
  candidatos: ApuracaoCandidato[];
}
