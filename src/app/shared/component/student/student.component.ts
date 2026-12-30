import { Component, OnInit } from '@angular/core';
import { Istudent } from '../../models/student';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss']
})
export class StudentComponent implements OnInit {

  studentArr: Array<Istudent> = [
    {
      id: '1',
      name: 'rahul',
      age: 23,
      mark: 39
    },
    {
      id: '2',
      name: 'Atul',
      age: 24,
      mark: 95
    },
    {
      id: '3',
      name: 'Mahesh',
      age: 22,
      mark: 89
    }
  ]

  constructor() { }

  ngOnInit(): void {
  }

}
