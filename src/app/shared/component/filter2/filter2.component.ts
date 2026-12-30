import { Component, OnInit } from '@angular/core';
import { Iproduct } from '../../models/product';
import { productArr } from '../../consts/product';

@Component({
  selector: 'app-filter2',
  templateUrl: './filter2.component.html',
  styleUrls: ['./filter2.component.scss']
})
export class Filter2Component implements OnInit {

  productArr: Array<Iproduct> = productArr;
  searchedValue: string = '';

  onSearch(eve: Event) {
    let val = (eve.target as HTMLInputElement).value.trim();
    this.searchedValue = val;
  }
  constructor() { }

  ngOnInit(): void {
  }

}
