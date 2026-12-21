import { IoMdAdd } from "react-icons/io";

const CardAddTask = () => {
  return (
    <button
      type="button"
      className="inline-flex items-center gap-1 bg-transparent hover:bg-gray-400 text-black font-semibold hover:text-white py-2 px-4 rounded transition-colors duration-200 cursor-pointer"
    >
      <IoMdAdd className="text-xl" />
      ADD TASK
    </button>
  );
};

export default CardAddTask;
