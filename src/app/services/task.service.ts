import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private http = inject(HttpClient);

  private tasks = signal<string[]>(
    JSON.parse(localStorage.getItem('tasks') || '[]')
    .filter((task: any) => typeof task === 'string')
  );

  private loaded : boolean = false;

  private saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks()));
  }

    fetchTasks() {

        if (this.tasks().length > 0) {
          console.log('Date deja în localStorage, nu mai facem request!');
          return;
        }

        if (this.loaded) {
            console.log('Date deja încărcate, nu mai facem request!');
            return;
        }

        this.http.get<any[]>('https://jsonplaceholder.typicode.com/todos')
            .subscribe(data => {
                const taskTitles = data.slice(0, 10).map(item => item.title);
                this.tasks.set(taskTitles);
                this.loaded = true;
           });
    }

  getTasks() {
    return this.tasks;
  }

  addTask(task: string) {
    this.tasks.update(current => [...current, task]);
    this.saveTasks();
  }

  removeTask(index: number) {
    this.tasks.update(current => current.filter((_, i) => i !== index));
    this.saveTasks();
  }

  updateTask(index: number, newValue: string) {
    this.tasks.update(current => current.map((task, i) => i === index ? newValue : task));
    this.saveTasks();
  }
}