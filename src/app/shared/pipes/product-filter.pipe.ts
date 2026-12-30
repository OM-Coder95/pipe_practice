import { Pipe, PipeTransform } from '@angular/core';
import { Iproduct } from '../models/product';

@Pipe({
  name: 'productFilter'
})
export class ProductFilterPipe implements PipeTransform {

  transform(productArr: Array<Iproduct>, searchedValue: string): Array<Iproduct> {
    if (!productArr) {
      return [];
    }

    const sValue = searchedValue.trim().toLowerCase();
    if (!searchedValue) {
      return productArr;
    }

    return productArr.filter(p => p.name.toLowerCase().includes(sValue));
  }

}
