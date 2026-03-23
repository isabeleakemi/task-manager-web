import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task';
import { Task } from '../../models/task';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-task-list',
  imports: [CommonModule, 
    MatCardModule,
    MatChipsModule,
    MatProgressSpinnerModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList implements OnInit {
  tasks: Task[] = [];
  loading = true;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks() {
    this.loading = true;

    this.taskService.getTasks()
      .subscribe(data => {
        this.tasks = data;
        this.loading = false;
      });
  }

  getColor(status: string | undefined) {
    if (status === 'Processed') return 'primary';
    if (status === 'Pending') return 'warn';
    return '';
  }
}
