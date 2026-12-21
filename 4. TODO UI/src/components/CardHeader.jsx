import { day, date } from "../store/Day-Date"
import { FaCalendarAlt } from "react-icons/fa";
import { HiDotsVertical } from "react-icons/hi";
import { FaList } from "react-icons/fa";

const CardHeader = () => {
  return (
    <div className='flex justify-center p-5'>
        <div className='w-full max-w-md min-h-150 bg-white rounded-4xl p-6 shadow-xl/30'>
            <div className="flex justify-between items-center">
                <h1 className='text-3xl font-bold text-gray-900'>
                    My Everyday
                </h1>
                <HiDotsVertical className="text-gray-600 text-xl"/>
            </div>
            <div className="flex items-center justify-between mt-4">
                <p className="inline-flex items-center gap-2 text-gray-500 text-sm">
                    <FaCalendarAlt />
                    {day} {date}
                </p>
                <p className="inline-flex items-center gap-2 text-gray-500 text-sm">
                    <FaList />
                    All Tasks
                </p>
            </div>
        </div>
    </div>
)
}

export default CardHeader