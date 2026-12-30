import { Component, OnInit } from '@angular/core';
import { Iplayer } from '../../models/player';
import { playersArr } from '../../consts/player';

@Component({
  selector: 'app-player-filter',
  templateUrl: './player-filter.component.html',
  styleUrls: ['./player-filter.component.scss']
})
export class PlayerFilterComponent implements OnInit {

  playersArr: Array<Iplayer> = playersArr;
  searchTeam: string = '';

  onSearch(eve: Event) {
    let value = (eve.target as HTMLInputElement).value.trim();
    this.searchTeam = value;
  }
  constructor() { }

  ngOnInit(): void {
  }

}
