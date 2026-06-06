import React, { useContext, useState } from "react";
import Todo from "./Todo";
import { motion, AnimatePresence } from "framer-motion";
import { ToastContext } from "../context/ToastContext";

const TodoDisplay = () => {
  const [tableData, setTableData] = useState([]);

  const [editId, setEditId] = useState(0);
  const [updatedTask, setUpdatedTask] = useState("");
  const { toastMessage, showToast } = useContext(ToastContext);

  const addItem = (task) => {
    setTableData((prev) => [...prev, task]);
    showToast("New task added");
  };

  const removeItem = (id: number) => {
    setTableData(tableData.filter((i) => i.id !== id));
    showToast("Task Removed");
  };

  const onEdit = (id) => {
    setEditId(id);
  };

  const onSave = (id, task?: string) => {
    setTableData((prev) =>
      prev.map((data) => (data.id === id ? { ...data, todo: task } : data))
    );
    setUpdatedTask("");
    setEditId(null);
    showToast("Edited task added");
  };

  const onCancel = () => {
    setEditId(null);
  };

  const rowVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, x: -50 },
  };

  return (
    <div className="flex flex-col justify-center gap-5">
      <Todo addTask={addItem} />
      {tableData.length > 0 && (
        <table>
          <thead className=" border-b">
            <tr className="text-center">
              <td>Id</td>
              <td>Task</td>
              <td>Action</td>
            </tr>
          </thead>
          <tbody className="text-center ">
            <AnimatePresence>
              {tableData?.map((data) => {
                const isEditing = editId === data.id;
                return (
                  // <React.Fragment>
                  <motion.tr
                    key={data.id}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    variants={rowVariants}
                    layout
                    transition={{
                      duration: 0.2,
                      ease: "easeInOut",
                      delay: 0.1,
                    }}
                    className="border-b"
                  >
                    <td>{data.id}</td>
                    {isEditing ? (
                      <td>
                        <input
                          className="border border-zinc-300 rounded focus-visible:outline-none px-1"
                          type="text"
                          value={updatedTask}
                          onChange={(e) => setUpdatedTask(e.target.value)}
                        />
                      </td>
                    ) : (
                      <td>{data.todo}</td>
                    )}
                    <td className="flex basis-3 gap-1 p-2 w-fit mx-auto justify-center">
                      {data.id && data.todo && (
                        <button
                          className="px-1 bg-red-500! hover:bg-orange-800! rounded w-fit cursor-pointer"
                          onClick={() => removeItem(data.id)}
                        >
                          Remove
                        </button>
                      )}
                      {!isEditing && (
                        <button
                          className="px-1 bg-orange-500! hover:bg-pink-800! rounded w-fit cursor-pointer"
                          onClick={() => onEdit(data.id)}
                        >
                          Edit
                        </button>
                      )}
                      {isEditing && data.id === editId && (
                        <button
                          className="px-1 bg-green-500! hover:bg-green-800! rounded w-fit cursor-pointer"
                          onClick={() => onSave(data.id, updatedTask)}
                        >
                          Save
                        </button>
                      )}
                      {isEditing && data.id === editId && (
                        <button
                          className="px-1 bg-slate-500! hover:bg-cyan-600! rounded w-fit cursor-pointer"
                          onClick={onCancel}
                        >
                          Cancel
                        </button>
                      )}
                    </td>
                  </motion.tr>
                  // </React.Fragment>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>
      )}
    </div>
  );
};

export default TodoDisplay;
