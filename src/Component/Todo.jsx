import React from "react";

function Todo({todo , index , delTodo}) {
  return (
    <div className="todo">
      <p>{todo}</p>
      <input type="checkbox" />
      <button onClick={()=>delTodo(index)}>Delete</button>
    </div>
  );
}

export default Todo;
