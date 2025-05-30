import { Component } from '@angular/core';
import { Task } from '../../core/models/task.model';
import { tasks } from '../../core/mock_data/tasks';

@Component({
  selector: 'app-task-list',
  standalone: false,
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss']
})
export class TaskListComponent {
  myTasks: Task[] = tasks;

  deleteTask(index: number): void{
    console.log(`Видалити завдання з індексом: ${index}`);
  }
}