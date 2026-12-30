import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'power'
})
export class PowerPipe implements PipeTransform {

  transform(number: number, exponent: number): number {
    return Math.pow(number, exponent);
  }
}
