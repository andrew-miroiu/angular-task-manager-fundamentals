import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css'
})
export class TaskDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private taskService = inject(TaskService);

  taskId = signal<number>(0);
  taskName = signal<string>('');

  ngOnInit() {
    const id = Number(this.route.snapshot.params['id']);
    const tasks = this.taskService.getTasks()();

    this.taskId.set(id);
    this.taskName.set(tasks[id] ?? 'Task negăsit');
  }
}