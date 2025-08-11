import { Task } from '../models/task.model';
import { TaskStatus } from '../models/status.enum';

export const tasks: Task[] = [
  {
    id: 0,
    title: 'Встановити Angular',
    assignee: 'Роман',
    dueDate: new Date('2025-02-14'),
    status: TaskStatus.DONE
  },
  {
    id: 1,
    title: 'Ознайомитися з компонентами',
    description: 'Ознайомитися з компонентами та оглянути взаємодію між ними',
    assignee: 'Роман',
    dueDate: new Date('2025-02-15'),
    status: TaskStatus.IN_PROGRESS
  },
  {
    id: 2,
    title: 'Ознайомитися з Control Flow',
    description: 'Ознайомитися з старим і новим підходом до Control Flow',
    assignee: 'Роман',
    dueDate: new Date('2025-02-25'),
    status: TaskStatus.IN_PROGRESS
  },
];