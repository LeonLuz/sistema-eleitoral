import type { Perfil } from './models/models';

export interface ItemMenu {
  titulo: string;
  url: string;
  icone: string;
  perfis: Perfil[];
  descricao: string;
}

const TODOS: Perfil[] = ['CHEFE_SECAO', 'ELEITOR', 'CANDIDATO'];

export const ITENS_MENU: ItemMenu[] = [
  { titulo: 'Início', url: '/inicio', icone: 'home-outline', perfis: TODOS, descricao: '' },
  {
    titulo: 'Eleições',
    url: '/chefe/eleicoes',
    icone: 'calendar-outline',
    perfis: ['CHEFE_SECAO'],
    descricao: 'Cadastrar, abrir e encerrar eleições',
  },
  {
    titulo: 'Eleitores',
    url: '/chefe/eleitores',
    icone: 'people-outline',
    perfis: ['CHEFE_SECAO'],
    descricao: 'Cadastrar, alterar e excluir eleitores',
  },
  {
    titulo: 'Candidatos',
    url: '/chefe/candidatos',
    icone: 'ribbon-outline',
    perfis: ['CHEFE_SECAO'],
    descricao: 'Cadastrar, alterar e excluir candidatos',
  },
  {
    titulo: 'Partidos',
    url: '/chefe/partidos',
    icone: 'flag-outline',
    perfis: ['CHEFE_SECAO'],
    descricao: 'Cadastrar e listar partidos',
  },
  {
    titulo: 'Novo chefe de seção',
    url: '/chefe/novo-chefe',
    icone: 'shield-checkmark-outline',
    perfis: ['CHEFE_SECAO'],
    descricao: 'Cadastrar outro chefe de seção',
  },
  {
    titulo: 'Votar',
    url: '/votacao',
    icone: 'checkbox-outline',
    perfis: ['ELEITOR'],
    descricao: 'Votar nas eleições abertas',
  },
  {
    titulo: 'Acompanhar votação',
    url: '/acompanhamento',
    icone: 'stats-chart-outline',
    perfis: TODOS,
    descricao: 'Ver a contagem parcial dos votos',
  },
  {
    titulo: 'Resultados',
    url: '/resultados',
    icone: 'trophy-outline',
    perfis: TODOS,
    descricao: 'Ver o resultado das eleições encerradas',
  },
  { titulo: 'Meu perfil', url: '/perfil', icone: 'person-outline', perfis: TODOS, descricao: '' },
  { titulo: 'Integrantes', url: '/integrantes', icone: 'information-circle-outline', perfis: TODOS, descricao: '' },
];

export const NOMES_PERFIS: Record<Perfil, string> = {
  CHEFE_SECAO: 'Chefe de seção',
  ELEITOR: 'Eleitor',
  CANDIDATO: 'Candidato',
};
