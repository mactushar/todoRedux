import { TiDeleteOutline } from "react-icons/ti";
import { useDispatch } from "react-redux";
import { todoActions } from "./utils/RTK/todoSlice";

const Todo = ({ todo, index }) => {
  const dispatch = useDispatch();

  const deleteTodos = () => {
    dispatch(todoActions.todoDelete(todo.id));
  };

  const toggleTodo = () => {
    dispatch(todoActions.todoToggle(todo.id));
  };

  return (
    <div
      className="flex items-center justify-between px-4 py-2 rounded-xl
      bg-white/5 backdrop-blur border border-white/10
      hover:bg-white/10 transition"
    >
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          className=" w-5 h-5 cursor-pointer appearance-none rounded-full border border-blue-400 checked:bg-blue-500 checked:border-blue-500 transition "
          checked={todo.completed}
          onChange={toggleTodo}
        />

        <span className="text-gray-400 text-sm">{index + 1}.</span>

        <p
          className={`text-base font-medium transition ${
            todo.completed ? "line-through text-gray-400 italic" : "text-white"
          }`}
        >
          {todo.todo}
        </p>
      </div>

      <button className="text-red-400 hover:text-red-500 transition">
        <TiDeleteOutline size={22} onClick={deleteTodos} />
      </button>
    </div>
  );
};

export default Todo;
