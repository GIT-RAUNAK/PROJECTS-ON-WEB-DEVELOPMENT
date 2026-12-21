import CardTodoListPill from "./CardTodoListPill";
import { todoList } from "../store/TodoList";
const CardTodoList = () => {
    
  return (
    <div>
        {todoList.map((item)=>
        (<p key={item.id}><CardTodoListPill title={item.title} time={item.time} /></p>)
        )}
    </div>
  )
}

export default CardTodoList