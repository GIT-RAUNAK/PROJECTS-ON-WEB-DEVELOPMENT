import { useState } from 'react'
import { todoList } from '../store/TodoList'
import TodoContext from './TodoContext';

const TodoProvider = ({children}) => {

    const [todos, setTodos] = useState(todoList);

  return (
    <TodoContext.Provider value={{todos, setTodos}}>
        {children}
    </TodoContext.Provider>
  )
}

export default TodoProvider