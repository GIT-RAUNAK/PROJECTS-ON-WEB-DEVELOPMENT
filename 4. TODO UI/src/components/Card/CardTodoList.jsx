import { useContext } from "react";
import CardTodoListPill from "./CardTodoListPill";
import TodoContext from "../../context/TodoContext";

const CardTodoList = () => {

    const {todos} = useContext(TodoContext);
    
  return (
    <div>
        {todos.map((item)=>
            (<CardTodoListPill 
                key={item.id}
                title={item.title} 
                time={item.time}
            />)
        )}
    </div>
  )
}

export default CardTodoList