import CardAddTask from "./CardAddTask";
import CardHeader from "./CardHeader";
import CardTodoList from "./CardTodoList";

const Card = () => {

  return (
    <div className='flex flex-col w-full max-w-md min-h-150 bg-white rounded-4xl p-6 shadow-xl/30 mx-auto'>
        <CardHeader />
        <CardTodoList />
        <div className="mt-auto mx-auto">
            <CardAddTask />
        </div>
    </div>
  )
}

export default Card