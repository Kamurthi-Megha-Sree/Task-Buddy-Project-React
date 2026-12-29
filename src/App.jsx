import { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import ProgressTracker from './components/ProgressTracker';

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try{
      const saved =JSON.parse(localStorage.getItem('tasks'));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  useEffect(()=>{
    localStorage.setItem('tasks',JSON.stringify(tasks));
  },[tasks]);
  const addTask =(task)=>{
    setTasks([...tasks, task]);
  };

  const updateTask = (updatedTask,index)=>{
    const newTasks = [...tasks];
    newTasks[index] = updatedTask;
    setTasks(newTasks);
  }

  const deleteTask =(index)=>{
    setTasks(tasks.filter((_, i) => i !==index));
  };
  return (
    <div>
      <header>
        <h1>TaskBuddy</h1>
        <p>Your friendly Task Manager</p>
      </header>
      <TaskForm addTask={addTask} />
      <TaskList tasks={tasks}
      updateTask ={updateTask}
      deleteTask ={deleteTask} />
      <ProgressTracker tasks={tasks} />
      {tasks.length > 0 &&(
        <button className="clear-btn" onClick={() => setTasks([])}>
          Clear All Tasks
        </button>
      )}
    </div>
  )
}
