import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {NgClass, NgForOf, NgIf} from '@angular/common';

interface ToDoItem {
  title: string;
  done: boolean;
}

@Component({
  selector: 'app-to-do-list',
  imports: [
    FormsModule,
    NgForOf,
    NgClass,
    NgIf
  ],
  templateUrl: './to-do-list.component.html',
  styleUrl: './to-do-list.component.scss'
})

export class ToDoListComponent {

  newItem = '';
  toDoList: ToDoItem[] = [
    { title: 'E-Mails beantworten', done: true },
    { title: 'Wohnung aufräumen', done: false },
    { title: '30 Minuten spazieren gehen', done: true },
    { title: 'Rechnungen bezahlen', done: false },
    { title: 'Einkaufsliste schreiben', done: false }
  ];
  addItem() {
    if (this.newItem.trim()) {
      this.toDoList.push({title: this.newItem.trim(), done: false});
    }
    this.newItem = '';
  }

  deleteItem(todo: ToDoItem) {
    this.toDoList = this.toDoList.filter((t) => t !== todo);
  }
}
