import React, { useState } from "react";
interface TodoProps {
  addTask: (task: { id: number; todo: string }) => void;
}
const Todo = ({ addTask }: TodoProps) => {
  const [task, setTask] = useState({ id: null, todo: "" });

  const handleAdd = () => {
    if (task.id !== null && task.todo) {
      addTask(task);
      setTask({ id: null, todo: "" });
    }
  };
  return (
    <div className="flex flex-col p-5 gap-3  items-center justify-center w-fit border rounded-xl">
      <p className="text-3xl">Tasker</p>
      <div className=" flex gap-5 justify-center">
        <label htmlFor="taskId">
          {" "}
          <input
            className="border border-zinc-300 rounded focus-visible:outline-none px-1"
            name="taskId"
            id="taskId"
            type="text"
            placeholder="id"
            value={task.id ?? ""}
            onChange={(e) => setTask({ ...task, id: Number(e.target.value) })}
          />
        </label>
        <label htmlFor="todo">
          <input
            className="border border-zinc-300 rounded focus-visible:outline-none px-1"
            name="todo"
            id="todo"
            type="text"
            placeholder="Task"
            value={task.todo}
            onChange={(e) => setTask({ ...task, todo: e.target.value })}
          />
        </label>
      </div>
      <button
        className="bg-fuchsia-800!  px-4 rounded-3xl cursor-pointer hover:bg-fuchsia-700!"
        onClick={handleAdd}
      >
        Add
      </button>
    </div>
  );
};

export default Todo;
