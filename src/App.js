import logo from './logo.svg';
import react from 'react';
import './App.css';
import { useRef, useState } from "react";



function App() {
  const [todos, setTodos] = useState([]);
  const inputRef = useRef()

  const handleAddToDo = () => {
    const text = inputRef.current.value;
    const newItem = { completed: false, text };
    setTodos([...todos, newItem]);
    inputRef.current.value = "" ;

  }

  const handleItemDone = (index) => {
    const newtodos = [...todos];
    newtodos[index].completed = !newtodos[index].completed ;
    setTodos(newtodos);
  
  }
  
  const handleDeleteItem = (index) => {
    const newtodos = [...todos];
    newtodos.splice(index, 1)
    setTodos(newtodos)

  }

  return (
    <div className="App">
      <h2>To Do List</h2>
      <div className="to-do-container">
        <ul>
          {todos.map(( {text, completed}, index) => {
            return (
              <div className="myitem">
                <li className={completed ? "done" : ""} key = {index} onClick={() => handleItemDone(index)}> {text} </li>
                <span onClick={() => handleDeleteItem(index)}> ❌ </span>
              </div>
            );
          })}
        </ul>
        <input ref = {inputRef} placeholder = "enter an item.." className="item-entry" /> 
        <button onClick={handleAddToDo}>Add</button>
      </div>
      
    </div>
  );
}

export default App;
