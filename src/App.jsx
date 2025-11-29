import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";


function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [showFinished, setshowFinished] = useState(true)

  useEffect(() => {
    const raw = localStorage.getItem("todos");
    if (!raw || raw === "undefined") {
      setTodos([]);
      return;
    }
    try {
      const parsed = JSON.parse(raw);
      setTodos(Array.isArray(parsed) ? parsed : []);
    } catch (err) {
      console.error("Failed to parse todos:", err);
      setTodos([]);
    }
  }, []);


  const saveTOLS = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }

  let togleFinished = (e) => {
    setshowFinished(!showFinished);
  }


  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    setTodo(t[0].todo);
    saveTOLS();
  }
  const handleDelete = (e, id) => {
    let newtodos = todos.filter(item => {
      return item.id !== id;
    });
    setTodos(newtodos)
    saveTOLS();
  }
  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, iscompleted: false }])
    setTodo("");
    saveTOLS();
  }
  const handleChange = (e) => {
    setTodo(e.target.value);
  }
  const handleCheckbox = (e) => {
    const id = e.target.name;

    let index = todos.findIndex(item => {
      return item.id === id;
    })
    let newtodos = [...todos]
    newtodos[index].iscompleted = !newtodos[index].iscompleted;
    setTodos(newtodos)
    saveTOLS();
  }
  return (
    <>
      <Navbar />
      <div className="md:container shadow-xl bg-blue-100 md:mx-auto my-5 p-5 rounded-xl min-h-[80vh] md:w-1/2">
        <div className="flex font-bold justify-center  mt-3">
          <nav className=' text-lg md:text-2xl underline '>iTask</nav>
          <nav className=' text-lg md:text-2xl'>-Manage your todos at one place</nav>

        </div>
        <div className="addtodo flex flex-col mb-5">
          <h2 className='text-lg font-bold'>Add a Todo</h2>
          <input onChange={handleChange} value={todo} className='bg-white border-2 rounded-sm p-1' type="text" />
          <button onClick={handleAdd} disabled={todo.length <= 3} className='shadow-xl my-5 bg-blue-600 text-sm font-bold text-white hover:text-black hover:bg-blue-300 hover:cursor-pointer py-1 px-4 rounded-[5px]'>Add</button>
        </div>
        <input type="checkbox" onChange={togleFinished} checked={showFinished} /> Show finished
        <hr className='mt-5' />
        <h2 className=' text-lg font-bold mt-5'>Your Todos</h2>

        <div className="todos">
          {todos.length === 0 && <div className='my-3'>No todos added yet</div>}
          {todos.map(item => {


            return (showFinished || !item.iscompleted) && <div key={item.id} className="todo flex my-5  justify-between">
              <div className="flex gap-5">
                <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.iscompleted} id="" />
                <div className={item.iscompleted ? "line-through" : ""}>{item.todo}</div>
              </div>
              <div className="buttons flex">
                <button className='mx-2 bg-blue-600 text-sm font-bold text-white hover:text-black hover:bg-blue-300 hover:cursor-pointer h-6 px-2 rounded-[5px]' onClick={(e) => { handleEdit(e, item.id) }}><FaEdit /></button>
                <button className='mx-2 bg-blue-600 text-sm font-bold text-white hover:text-black hover:bg-blue-300 hover:cursor-pointer h-6 px-2  rounded-[5px]' onClick={(e) => { handleDelete(e, item.id) }}><MdDelete /></button>
              </div>
            </div>
          })}
        </div>
      </div>
    </>
  )
}

export default App
