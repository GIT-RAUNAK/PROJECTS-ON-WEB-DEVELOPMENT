import { useContext, useState } from "react";
import TodoContext from "../../context/TodoContext";

const AddTaskForm = ({ onTaskAdded }) => {
  const { setTodos } = useContext(TodoContext);

  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !time) return;

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      time: time,
    };

    setTodos((prevTodos) => [...prevTodos, newTask]);

    setTitle("");
    setTime("");

    onTaskAdded();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-sm mx-auto bg-white p-5 rounded-2xl border border-gray-200 shadow-sm"
    >
      <h2 className="text-xl font-bold text-gray-900 mb-1">
        Add New Task
      </h2>

      <p className="text-sm text-gray-500 mb-5">
        Enter your task details below.
      </p>

      <div className="mb-4">
        <label
          htmlFor="title"
          className="block mb-2 text-sm font-semibold text-gray-700"
        >
          Task Title
        </label>

        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Study React"
          className="w-full px-3 py-3 text-sm text-gray-900 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-200 transition"
          required
        />
      </div>
      
      <div className="mb-5">
        <label
          htmlFor="time"
          className="block mb-2 text-sm font-semibold text-gray-700"
        >
          Task Time
        </label>

        <input
          type="time"
          id="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="w-full px-3 py-3 text-sm text-gray-900 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-200 transition"
          required
        />
      </div>
      
      <button
        type="submit"
        className="w-full bg-gray-900 text-white font-semibold text-sm py-3 rounded-xl hover:bg-gray-700 active:scale-[0.98] transition cursor-pointer"
      >
        + Add Task
      </button>
    </form>
  );
};

export default AddTaskForm;
