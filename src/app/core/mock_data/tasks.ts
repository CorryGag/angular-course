import { Task } from '../models/task.model';
import { TaskStatus } from '../models/status.enum';

export const tasks: Task[] = [
  {
    id: 0,
    title: 'Встановити Angular',
    assignee: 'Роман',
    dueDate: '14.02.2025',
    status: TaskStatus.DONE
  },
  {
    id: 1,
    title: 'Ознайомитися з компонентами',
    description: 'Ознайомитися з компонентами та оглянути взаємодію між ними',
    assignee: 'Роман',
    dueDate: '15.02.2025',
    status: TaskStatus.IN_PROGRESS
  },
  {
    id: 2,
    title: 'Ознайомитися з Control Flow',
    description: 'Ознайомитися з старим і новим підходом до Control Flow',
    assignee: 'Роман',
    dueDate: '25.02.2025',
    status: TaskStatus.IN_PROGRESS
  },
];