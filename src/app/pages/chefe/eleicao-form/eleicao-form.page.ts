import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NavController } from '@ionic/angular';
import { IonButton, IonContent, IonInput, IonItem, IonList, IonSelect, IonSelectOption } from '@ionic/angular';

import { EleicaoService } from '../../../core/services/eleicao.service';
import { FeedbackService } from '../../../core/services/feedback.service';
import { CabecalhoComponent } from '../../../shared/components/cabecalho/cabecalho.component';

@Component({
  selector: 'app-eleicao-form',
  templateUrl: 'eleicao-form.page.html',
  imports: [
    ReactiveFormsModule,
    IonContent,
    IonList,
    IonItem,
    IonInput,
    IonSelect,
    IonSelectOption,
    IonButton,
    CabecalhoComponent,
  ],
})
export class EleicaoFormPage {
  private readonly eleicaoService = inject(EleicaoService);
  private readonly feedback = inject(FeedbackService);
  private readonly nav = inject(NavController);

  readonly form = inject(FormBuilder).nonNullable.group({
    descricao: ['', [Validators.required, Validators.maxLength(150)]],
    dataEleicao: ['', Validators.required],
    turno: [1, Validators.required],
    horarioAbertura: ['08:00', Validators.required],
    horarioEncerramento: ['17:00', Validators.required],
  });

  async salvar(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      await this.feedback.aviso('Dados incompletos', 'Preencha todos os campos da eleição.');
      return;
    }
    const loading = await this.feedback.carregando('Salvando...');
    this.eleicaoService.cadastrar(this.form.getRawValue()).subscribe({
      next: async () => {
        await loading.dismiss();
        await this.feedback.sucesso('Eleição cadastrada.');
        this.nav.navigateBack('/chefe/eleicoes');
      },
      error: async (erro) => {
        await loading.dismiss();
        await this.feedback.erro(erro);
      },
    });
  }
}
