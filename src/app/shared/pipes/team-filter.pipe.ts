import { Pipe, PipeTransform } from '@angular/core';
import { Iplayer } from '../models/player';

@Pipe({
  name: 'teamFilter'
})
export class TeamFilterPipe implements PipeTransform {

  transform(playersArr: Array<Iplayer>, searchTeam: string): Array<Iplayer> {

    if (!playersArr) {
      return [];
    }

    const searchValue = searchTeam.trim().toLowerCase();
    if (!searchTeam) {
      return playersArr;
    }

    return playersArr.filter(p => p.team.toLowerCase().includes(searchValue) || p.name.toLowerCase().includes(searchValue));
  }

}
