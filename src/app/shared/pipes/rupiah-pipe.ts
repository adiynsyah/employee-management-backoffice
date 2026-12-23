import { formatNumber } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'rupiah' })
export class RupiahPipe implements PipeTransform {
  transform(value: number): string {
    return `Rp. ${formatNumber(value, 'id-ID', '1.2-2')}`;
  }
}
