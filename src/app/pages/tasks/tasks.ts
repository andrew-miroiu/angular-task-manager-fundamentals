import { Component, inject, signal, OnInit, OnDestroy, computed} from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { TaskService } from '../../services/task.service';
import { TaskItem } from '../../components/task-item/task-item';


@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, TaskItem, DatePipe, DecimalPipe],
  templateUrl: './tasks.html',
  styleUrls: ['./tasks.css'],
})
export class Tasks implements OnInit, OnDestroy {
  private taskService = inject(TaskService);

  tasks = this.taskService.getTasks();
  newTask = signal('');
  searchTerm = signal('');
  today = new Date();

  filteredTasks = computed(() => {
    const term = this.searchTerm().toLowerCase();
    return this.tasks().filter(task => task.toLowerCase().includes(term));
  });
  
  ngOnInit() {
    this.taskService.fetchTasks();
  }

  ngOnDestroy() {
    console.log('Tasks component a fost distrus!');
  }

  addTask() {
    const value = this.newTask().trim();
    if (!value) return;
    this.taskService.addTask(value);
    this.newTask.set('');
  }

  removeTask(index: number) {
    this.taskService.removeTask(index);
  }

  updateTask(event: { index: number, newValue: string }) {
    this.taskService.updateTask(event.index, event.newValue);
  }

}