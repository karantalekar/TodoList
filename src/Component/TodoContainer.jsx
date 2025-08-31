import React from "react";
import Todo from "./Todo";
function TodoContainer({ todos ,delTodo }) {
  return (
    <div className="container">
      {todos.map((todo , index) => {
        return (
                <Todo todo={todo} index={index} delTodo={delTodo}/>
        );
      })}
      <footer>
        <p>© Karan Talekar 2025 | All rights reserved</p>
      </footer>
    </div>
  );
}

export default TodoContainer;
