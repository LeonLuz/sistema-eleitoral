import { Component, OnInit, computed, inject, input, output, signal } from '@angular/core';
import { IonList } from '@ionic/angular';

import { Eleicao, StatusEleicao } from '../../../core/models/models';
import { EleicaoService } from '../../../core/services/eleicao.service';
import { mensagemErro } from '../../../core/utils/mensagem-erro';
import { EleicaoItemComponent } from '../eleicao-item/eleicao-item.component';
import { EstadoVazioComponent } from '../estado-vazio/estado-vazio.component';

@Component({
  selector: 'app-lista-eleicoes',
  template: `
    @if (erro()) {
      <app-estado-vazio
        icone="cloud-offline-outline"
        [mensagem]="erro()!"
        textoAcao="Tentar novamente"
        (acao)="carregar()"
      ></app-estado-vazio>
    } @else if (carregado() && visiveis().length === 0) {
      <app-estado-vazio icone="calendar-outline" [mensagem]="mensagemVazia()"></app-estado-vazio>
    } @else {
      <ion-list>
        @for (eleicao of visiveis(); track eleicao.id) {
          <app-eleicao-item [eleicao]="eleicao" (click)="selecionada.emit(eleicao)"></app-eleicao-item>
        }
      </ion-list>
    }
  `,
  imports: [IonList, EleicaoItemComponent, EstadoVazioComponent],
})
export class ListaEleicoesComponent implements OnInit {
  private readonly eleicaoService = inject(EleicaoService);

  readonly status = input<StatusEleicao[]>([]);
  readonly mensagemVazia = input('Nenhuma eleição disponível.');
  readonly selecionada = output<Eleicao>();

  readonly eleicoes = signal<Eleicao[]>([]);
  readonly carregado = signal(false);
  readonly erro = signal<string | null>(null);

  readonly visiveis = computed(() => {
    const filtro = this.status();
    return filtro.length === 0 ? this.eleicoes() : this.eleicoes().filter((e) => filtro.includes(e.status));
  });

  ngOnInit(): void {
    this.carregar();
  }

  carregar(aoTerminar?: () => void): void {
    this.eleicaoService.listar().subscribe({
      next: (eleicoes) => {
        this.eleicoes.set(eleicoes);
        this.carregado.set(true);
        this.erro.set(null);
        aoTerminar?.();
      },
      error: (erro) => {
        this.erro.set(mensagemErro(erro));
        aoTerminar?.();
      },
    });
  }
}
