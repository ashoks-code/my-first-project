"use client";
import { useState } from "react";

export default function Home() {
  const [task, setTask] = useState("");
  const [list, setList] = useState<string[]>([]);

  const addTask = () => {
    setList([...list, task]);
    setTask("");
  };

  return (
    <div style={{padding:20}}>
      <h1>Smart Task Manager</h1>

      <input
        value={task}
        onChange={(e)=>setTask(e.target.value)}
      />

      <button onClick={addTask}>Add</button>

      <ul>
        {list.map((t,i)=>(
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  );
}