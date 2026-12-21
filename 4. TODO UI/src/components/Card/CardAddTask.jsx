import { useState } from "react";
import { IoMdAdd } from "react-icons/io";
import AddTaskForm from "./AddTaskForm";

const CardAddTask = () => {

    const [showForm, setShowForm] = useState(false);

    const handleForm = () => {
      setShowForm(true);
    }

  return (
    <div>
      {!showForm &&
        (
          <button
            type="button"
            onClick={handleForm}
            className="inline-flex items-center gap-1 bg-transparent hover:bg-gray-400 text-black font-semibold hover:text-white py-2 px-4 rounded transition-colors duration-200 cursor-pointer"
          >
            <IoMdAdd className="text-xl" />
            ADD TASK
          </button>
        )
      }
      {showForm && <AddTaskForm onTaskAdded={() => setShowForm(false)}/>}
    </div>
  );
};

export default CardAddTask;
