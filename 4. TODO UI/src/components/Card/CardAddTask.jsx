import { useContext } from "react";
import { IoMdAdd } from "react-icons/io";
import TodoContext from "../../context/TodoContext";

const CardAddTask = ({onAddTask}) => {

    const {todos, setTodos} = useContext(TodoContext);

    const handleAddTask = () => {
        const newTask = {
            id: Date.now(),
            title: "Breakfast",
            time: "09:00PM"
        }

        setTodos([...todos, newTask])
    }

  return (
    <button
      type="button"
      onClick={handleAddTask}
      className="inline-flex items-center gap-1 bg-transparent hover:bg-gray-400 text-black font-semibold hover:text-white py-2 px-4 rounded transition-colors duration-200 cursor-pointer"
    >
      <IoMdAdd className="text-xl" />
      ADD TASK
    </button>
  );
};

export default CardAddTask;
