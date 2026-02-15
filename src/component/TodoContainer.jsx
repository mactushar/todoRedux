import { useState } from "react";
import Todo from "./Todo";
import { useDispatch, useSelector } from "react-redux";
import { todoActions } from "./utils/RTK/todoSlice";


const TodoContainer = () => {
    const dispatch =useDispatch()
  const todo = useSelector((store) => store.todo.todos);
  console.log(todo);
  const [todos, setTodos] = useState([]);
  
  const [input, setInput]=useState("")
  
  const inputHandler = (e)=>{
    setInput(e.target.value)
  }

  const addTodo =()=>{
    if(!input) return
   
    dispatch(todoActions.addTodo(input))
    setInput("")



  }
  
  
  


  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-900 via-black to-gray-800">
      <div
        className="w-[90%] md:w-125 p-6 rounded-2xl 
        bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl"
      >
        <h1 className="text-2xl font-bold text-white text-center mb-5">
          My Todo List
        </h1>

        <div className="flex h-11 mb-5 rounded-xl overflow-hidden border border-white/20">
          <input
            type="text"
            placeholder="Enter your todo..."
            className="w-[75%] px-4 bg-transparent text-white placeholder-gray-400 outline-none"
            value={input}
            onChange={inputHandler}
           
          />

          <button className="w-[25%] bg-blue-500 hover:bg-blue-600 transition text-white font-semibold" onClick={addTodo}>
            Add
          </button>
        </div>

        <div className="space-y-3">
          {todo.map((todo, index) => (
            <Todo key={todo.id} todo={todo} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TodoContainer;
