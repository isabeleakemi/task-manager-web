import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-task-form',
  imports: [FormsModule, 
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule,
    MatSnackBarModule,
    MatProgressSpinnerModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm {
  message = '';
  loading = false;

constructor(
  private taskService: TaskService,
  private snackBar: MatSnackBar
) {}

submit() {
  if (!this.message) return;

  this.loading = true;

  this.taskService.createTask({ message: this.message })
    .subscribe({
      next: () => {
        this.message = '';
        this.loading = false;
        this.snackBar.open('Tarefa enviada com sucesso 🚀', 'OK', {
          duration: 3000
        });
      },
      error: () => {
        this.loading = false;
        this.snackBar.open('Erro ao enviar tarefa ❌', 'OK', {
          duration: 3000
        });
      }
    });
  }
}
