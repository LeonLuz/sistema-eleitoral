import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'hora' })
export class HoraPipe implements PipeTransform {
  transform(valor: string | null | undefined): string {
    return valor ? valor.slice(0, 5) : '';
  }
}
