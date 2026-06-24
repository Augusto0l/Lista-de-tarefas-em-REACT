import type { Task } from '../App';

interface TaskItemProps {
  task: Task;
  onToggle: (taskId: number) => void;
  onDelete: (taskId: number) => void;
}

function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  return (
    <li className={`task-item ${task.completed ? 'task-item--completed' : ''}`}>
      <div className="task-item__content">
        <button
          type="button"
          aria-label={task.completed ? 'Marcar como pendente' : 'Marcar como concluída'}
          className="button button--secondary"
          onClick={() => onToggle(task.id)}
        >
          {task.completed ? 'Desfazer' : 'Concluir'}
        </button>
        <span className="task-item__title">{task.title}</span>
      </div>
      <button
        type="button"
        className="button button--secondary"
        onClick={() => onDelete(task.id)}
        aria-label={`Excluir tarefa ${task.title}`}
      >
        Excluir
      </button>
    </li>
  );
}

export default TaskItem;
