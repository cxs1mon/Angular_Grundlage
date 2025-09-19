import {Component, inject} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {NgClass, NgForOf, NgIf} from '@angular/common';
import {ToDoService} from '../service/to-do.service'


@Component({
  selector: 'app-to-do-list',
  imports: [
    FormsModule,
    NgForOf,
    NgClass,
    NgIf
  ],
  templateUrl: './to-do-list.component.html',
  styleUrl: './to-do-list.component.scss',
  standalone: true
})

export class ToDoListComponent {
  newItem = '';

  private service = inject(ToDoService)

  toDoList = this.service.getAll();

  addItem() {
    if (this.newItem.trim()) {
      this.service.addItem(this.newItem);
      this.toDoList = this.service.getAll();
    }
    this.newItem = '';
    console.log('add Item');
  }

  deleteItem(todo: any) {
    this.service.deleteItem(todo);
    this.toDoList = this.service.getAll();
    console.log('Delete item');
  }


  editItem() {
    console.log('Edit Item');
  }

}
