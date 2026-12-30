import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-first',
  templateUrl: './first.component.html',
  styleUrls: ['./first.component.scss']
})
export class FirstComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  // upercase
  username: string = "angular developer";

  // lowercase
  name: string = 'HELLO RAHUL'

  // date
  today: any = new Date();

  // currency
  price: number = 2500;

  // decimal
  number1: number = 1234.56789;
  number2: number = 45.5;
  number3: number = 9999.999;

  // percent
  percentage1 = 0.25;
  percentage2 = 0.50;
  percentage3 = 0.75678;

  // reverse pipe use
  username2: string = 'Angular Developer'

  // prefix pipe
  name1: string = 'Ram'
  name2: string = 'Om'
  name3: string = 'Hari'

  // truncate pipe
  para = "Angular is a popular framework"

  // power pipe
  num : number = 2;
  num2 : number = 3;
}
