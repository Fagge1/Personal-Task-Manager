import React, { useState, createContext, useContext } from "react";
import type { ReactNode } from "react";

type Task = { id: string; title: string };

type ThemeContextValue = {
  dark: boolean;
  toggle: () => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [dark, setDark] = useState(false);
  return (
    <ThemeContext.Provider value={{ dark, toggle: () => setDark((d) => !d) }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const ThemeToggleButton = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) return null;
  return (
    <button onClick={ctx.toggle} style={{ marginLeft: 12 }}>
      {ctx.dark ? "Light" : "Dark"} mode
    </button>
  );
};

function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const addTask = (title: string) => {
    if (!title.trim()) return;
    const newTask: Task = { id: String(Date.now()), title: title.trim() };
    setTasks((t) => [newTask, ...t]);
  };
  return { tasks, addTask };
}

function TaskForm({ onAdd }: { onAdd: (title: string) => void }) {
  const [title, setTitle] = useState("");
  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    onAdd(title);
    setTitle("");
  };
  return (
    <form onSubmit={submit} style={{ marginTop: 12 }}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New task"
        style={{ padding: 6, width: 240 }}
      />
      <button type="submit" style={{ marginLeft: 8 }}>
        Add
      </button>
    </form>
  );
}

function TaskManager() {
  const { tasks, addTask } = useTasks();
  const theme = useContext(ThemeContext);
  const dark = theme?.dark ?? false;

  return (
    <div
      style={{
        padding: 20,
        minHeight: "100vh",
        background: dark ? "#111" : "#fff",
        color: dark ? "#eee" : "#111",
        transition: "background 0.2s, color 0.2s",
      }}
    >
      <h1>Task Manager</h1>
      <ThemeToggleButton />
      <TaskForm onAdd={addTask} />
      <h3 style={{ marginTop: 18 }}>Your Tasks:</h3>
      {tasks.length === 0 ? (
        <p>No tasks yet</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>{task.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <TaskManager />
    </ThemeProvider>
  );
}