import { Injectable } from '@angular/core';

interface ToDoItem {
  title: string;
  done: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ToDoService {

  private storageKey = 'todoList';
  private toDoList: ToDoItem[] = [];

  constructor() {
    // daten beim start aus localstorage laden
    const data = localStorage.getItem(this.storageKey);
    if (data) {
      // daten in liste einfügem
      this.toDoList = JSON.parse(data);
    }
  }

  // methode um daten in localstorage zu aktualisieren
  private save() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.toDoList));
  }

  getAll(): ToDoItem[] {
    return [...this.toDoList];
  }

  addItem(title: string) {
    if (title && title.trim()) {
      // in liste speichern
      this.toDoList.push({ title: title.trim(), done: false });
      // im localstorage speichern
      this.save();
    }
  }

  deleteItem(todo: ToDoItem) {
    this.toDoList = this.toDoList.filter((t) => t !== todo);
    this.save();
  }

  toggleDone(todo: ToDoItem) {
    todo.done = !todo.done;
    this.save();
  }
}
