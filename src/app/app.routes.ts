import type { Routes } from '@angular/router';

import { autenticadoGuard, perfilGuard, visitanteGuard } from './core/guards/auth.guard';
import type { Perfil } from './core/models/models';

const CHEFE: Perfil[] = ['CHEFE_SECAO'];
const ELEITOR: Perfil[] = ['ELEITOR'];

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  {
    path: 'login',
    canActivate: [visitanteGuard],
    loadComponent: () => import('./pages/login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'integrantes',
    loadComponent: () => import('./pages/integrantes/integrantes.page').then((m) => m.IntegrantesPage),
  },
  {
    path: 'inicio',
    canActivate: [autenticadoGuard],
    loadComponent: () => import('./pages/inicio/inicio.page').then((m) => m.InicioPage),
  },
  {
    path: 'perfil',
    canActivate: [autenticadoGuard],
    loadComponent: () => import('./pages/perfil/perfil.page').then((m) => m.PerfilPage),
  },
  {
    path: 'chefe',
    canActivate: [perfilGuard],
    data: { perfis: CHEFE },
    children: [
      {
        path: 'eleicoes',
        loadComponent: () => import('./pages/chefe/eleicoes/eleicoes.page').then((m) => m.EleicoesPage),
      },
      {
        path: 'eleicoes/nova',
        loadComponent: () => import('./pages/chefe/eleicao-form/eleicao-form.page').then((m) => m.EleicaoFormPage),
      },
      {
        path: 'eleitores',
        loadComponent: () => import('./pages/chefe/eleitores/eleitores.page').then((m) => m.EleitoresPage),
      },
      {
        path: 'eleitores/novo',
        loadComponent: () => import('./pages/chefe/eleitor-form/eleitor-form.page').then((m) => m.EleitorFormPage),
      },
      {
        path: 'eleitores/:id',
        loadComponent: () => import('./pages/chefe/eleitor-form/eleitor-form.page').then((m) => m.EleitorFormPage),
      },
      {
        path: 'candidatos',
        loadComponent: () => import('./pages/chefe/candidatos/candidatos.page').then((m) => m.CandidatosPage),
      },
      {
        path: 'candidatos/novo',
        loadComponent: () =>
          import('./pages/chefe/candidato-form/candidato-form.page').then((m) => m.CandidatoFormPage),
      },
      {
        path: 'candidatos/:id',
        loadComponent: () =>
          import('./pages/chefe/candidato-form/candidato-form.page').then((m) => m.CandidatoFormPage),
      },
      {
        path: 'partidos',
        loadComponent: () => import('./pages/chefe/partidos/partidos.page').then((m) => m.PartidosPage),
      },
      {
        path: 'novo-chefe',
        loadComponent: () => import('./pages/chefe/novo-chefe/novo-chefe.page').then((m) => m.NovoChefePage),
      },
    ],
  },
  {
    path: 'votacao',
    canActivate: [perfilGuard],
    data: { perfis: ELEITOR },
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/votacao/eleicoes/votacao-eleicoes.page').then((m) => m.VotacaoEleicoesPage),
      },
      {
        path: ':id',
        loadComponent: () => import('./pages/votacao/votar/votar.page').then((m) => m.VotarPage),
      },
    ],
  },
  {
    path: 'acompanhamento',
    canActivate: [autenticadoGuard],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/acompanhamento/eleicoes/acompanhamento-eleicoes.page').then(
            (m) => m.AcompanhamentoEleicoesPage,
          ),
      },
      {
        path: ':id',
        loadComponent: () => import('./pages/acompanhamento/painel/painel.page').then((m) => m.PainelPage),
      },
    ],
  },
  {
    path: 'resultados',
    canActivate: [autenticadoGuard],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/resultados/eleicoes/resultados-eleicoes.page').then((m) => m.ResultadosEleicoesPage),
      },
      {
        path: ':id',
        loadComponent: () => import('./pages/resultados/resultado/resultado.page').then((m) => m.ResultadoPage),
      },
    ],
  },
  { path: '**', redirectTo: 'inicio' },
];
