import { useState } from "react"

const CardTodoListPill = ({title, time}) => {

    const [completed, setCompleted] = useState(false);

  return (
    <div className="flex justify-between items-center py-3 border-b border-gray-200">
        <div className="flex flex-col gap">
            <p className={`text-base font-medium ${completed ? "line-through text-gray-400" : "text-gray-900"}`}>{title}</p>
            <p className="text-sm text-gray-500">{time}</p>
        </div>
        <input
            type="checkbox"
            checked={completed}
            onChange={()=>setCompleted(!completed)}
            className="w-5 h-5 rounded-full accent-green-500 cursor-pointer"
        />
    </div>
  )
}

export default CardTodoListPill