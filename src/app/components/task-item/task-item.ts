import { Component, Input, Output, EventEmitter, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TruncatePipe } from '../../pipes/truncate-pipe';
import { CapitalizePipe } from '../../pipes/capitalize-pipe';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, TruncatePipe, CapitalizePipe],
  templateUrl: './task-item.html',
})
export class TaskItem implements OnInit {
  @Input() task: string = '';
  @Input() index: number = 0;

  @Output() deleteTask = new EventEmitter<number>();
  @Output() editTask = new EventEmitter<{ index: number, newValue: string }>();

  isEditing = signal(false);
  editValue = signal('');  // ← valoare locală, nu modificăm @Input direct

  ngOnInit() {
    this.editValue.set(this.task);  // ← copiem valoarea inițială
  }

  startEdit() {
    this.isEditing.set(true);
  }

  saveEdit() {
    this.editTask.emit({ index: this.index, newValue: this.editValue() });
    this.isEditing.set(false);
  }

  cancelEdit() {
    this.editValue.set(this.task);  // ← resetăm la valoarea originală
    this.isEditing.set(false);
  }

  onDelete() {
    this.deleteTask.emit(this.index);
  }
}