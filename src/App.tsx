import { FormEvent, useEffect, useMemo, useState } from 'react';
import './App.css';
import TaskItem from './components/TaskItem';

export type Filter = 'all' | 'pending' | 'completed';

export type Task = {
  id: number;
  title: string;
  completed: boolean;
};

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [darkMode, setDarkMode] = useState(false);

  const pendingTasksCount = useMemo(
    () => tasks.filter((task) => !task.completed).length,
    [tasks],
  );

  const completedTasksCount = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks],
  );

  const filteredTasks = useMemo(() => {
    if (filter === 'pending') {
      return tasks.filter((task) => !task.completed);
    }

    if (filter === 'completed') {
      return tasks.filter((task) => task.completed);
    }

    return tasks;
  }, [tasks, filter]);

  useEffect(() => {
    document.title = `${pendingTasksCount} tarefa(s) pendente(s)`;
  }, [pendingTasksCount]);

  const addTask = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      return;
    }

    const nextTask: Task = {
      id: Date.now(),
      title: trimmedTitle,
      completed: false,
    };

    setTasks((currentTasks) => [nextTask, ...currentTasks]);
    setTitle('');
  };

  const toggleTask = (taskId: number) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const deleteTask = (taskId: number) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));
  };

  const handleThemeToggle = () => {
    setDarkMode((currentValue) => !currentValue);
  };

  return (
    <div className={darkMode ? 'app app--dark' : 'app'}>
      <header className="header">
        <div>
          <p className="eyebrow">TaskFlow Web</p>
          <h1>Lista de tarefas</h1>
          <p className="subtitle">Organize atividades com tema claro e escuro.</p>
        </div>

        <button type="button" className="theme-toggle" onClick={handleThemeToggle}>
          {darkMode ? 'Modo claro' : 'Modo escuro'}
        </button>
      </header>

      <main className="content">
        <section className="card card--form">
          <form onSubmit={addTask} className="task-form">
            <label htmlFor="task-title" className="sr-only">
              Nova tarefa
            </label>
            <input
              id="task-title"
              type="text"
              placeholder="Adicionar nova tarefa"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="input"
            />
            <button type="submit" className="button button--primary">
              Adicionar
            </button>
          </form>

          <div className="status-bar">
            <span>{pendingTasksCount} pendente(s)</span>
            <span>{completedTasksCount} concluída(s)</span>
          </div>
        </section>

        <section className="card card--filters">
          <div className="filters">
            {(['all', 'pending', 'completed'] as Filter[]).map((option) => (
              <button
                type="button"
                key={option}
                className={option === filter ? 'filter-button filter-button--active' : 'filter-button'}
                onClick={() => setFilter(option)}
              >
                {option === 'all' ? 'Todas' : option === 'pending' ? 'Pendentes' : 'Concluídas'}
              </button>
            ))}
          </div>
        </section>

        <section className="card card--tasks">
          <h2 className="tasks-title">Tarefas</h2>
          {filteredTasks.length === 0 ? (
            <p className="empty-message">Nenhuma tarefa encontrada.</p>
          ) : (
            <ul className="task-list">
              {filteredTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                />
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
