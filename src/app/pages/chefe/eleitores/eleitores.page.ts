import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonContent,
  IonFab,
  IonFabButton,
  IonIcon,
  IonItem,
  IonItemOption,
  IonItemOptions,
  IonItemSliding,
  IonLabel,
  IonList,
  IonNote,
  IonRefresher,
  IonRefresherContent,
  IonSearchbar,
} from '@ionic/angular';
import { finalize } from 'rxjs';

import { Eleitor } from '../../../core/models/models';
import { EleitorService } from '../../../core/services/eleitor.service';
import { FeedbackService } from '../../../core/services/feedback.service';
import { completarRefresher } from '../../../core/utils/refresher';
import { CabecalhoComponent } from '../../../shared/components/cabecalho/cabecalho.component';
import { EstadoVazioComponent } from '../../../shared/components/estado-vazio/estado-vazio.component';

@Component({
  selector: 'app-eleitores',
  templateUrl: 'eleitores.page.html',
  imports: [
    IonContent,
    IonList,
    IonItem,
    IonItemSliding,
    IonItemOptions,
    IonItemOption,
    IonLabel,
    IonNote,
    IonIcon,
    IonFab,
    IonFabButton,
    IonSearchbar,
    IonRefresher,
    IonRefresherContent,
    CabecalhoComponent,
    EstadoVazioComponent,
  ],
})
export class EleitoresPage {
  private readonly eleitorService = inject(EleitorService);
  private readonly feedback = inject(FeedbackService);
  private readonly router = inject(Router);

  readonly eleitores = signal<Eleitor[]>([]);
  readonly busca = signal('');
  readonly carregado = signal(false);
  readonly falhou = signal(false);

  readonly filtrados = computed(() => {
    const termo = this.busca().toLowerCase();
    return this.eleitores().filter(
      (e) => e.nome.toLowerCase().includes(termo) || e.cpf.includes(termo) || e.tituloEleitor.includes(termo),
    );
  });

  ionViewWillEnter(): void {
    this.carregar();
  }

  carregar(evento?: Event): void {
    this.eleitorService
      .listar()
      .pipe(finalize(() => completarRefresher(evento)))
      .subscribe({
        next: (eleitores) => {
          this.eleitores.set(eleitores);
          this.carregado.set(true);
          this.falhou.set(false);
        },
        error: (erro) => {
          this.falhou.set(true);
          this.feedback.erro(erro, 'Erro ao carregar eleitores');
        },
      });
  }

  novo(): void {
    this.router.navigate(['/chefe/eleitores/novo']);
  }

  editar(eleitor: Eleitor): void {
    this.router.navigate(['/chefe/eleitores', eleitor.idUsuario]);
  }

  async excluir(eleitor: Eleitor, deslizante: IonItemSliding): Promise<void> {
    await deslizante.close();
    const confirmado = await this.feedback.confirmar('Excluir eleitor', `Deseja excluir ${eleitor.nome}?`, 'Excluir');
    if (!confirmado) {
      return;
    }
    this.eleitorService.excluir(eleitor.idUsuario).subscribe({
      next: () => {
        this.eleitores.update((lista) => lista.filter((e) => e.idUsuario !== eleitor.idUsuario));
        this.feedback.sucesso('Eleitor excluído.');
      },
      error: (erro) => this.feedback.erro(erro),
    });
  }
}
