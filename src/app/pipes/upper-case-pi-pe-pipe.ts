import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'upperCasePiPe',
})
export class UpperCasePiPePipe implements PipeTransform {

  transform(value: string, ...args: unknown[]): unknown {
    return value!.toUpperCase();
  }

}
