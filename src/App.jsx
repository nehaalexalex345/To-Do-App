import { useState, useEffect } from "react";

function App() {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [editIndex, setEditIndex] = useState(null);



  useEffect(() => {

    const savedTasks = JSON.parse(
      localStorage.getItem("tasks")
    );

    if(savedTasks){
      setTasks(savedTasks);
    }

  },[]);



  useEffect(() => {

    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );

  },[tasks]);




  const addTask = ()=>{

    if(task.trim()==="") return;


    setTasks([
      ...tasks,
      {
        text:task,
        completed:false
      }
    ]);


    setTask("");

  };




  const deleteTask=(index)=>{

    setTasks(
      tasks.filter((_,i)=>i!==index)
    );

  };




  const completeTask=(index)=>{

    setTasks(

      tasks.map((item,i)=>

        i===index
        ?
        {...item,completed:!item.completed}
        :
        item

      )

    );

  };





  const editTask=(index)=>{

    setEditIndex(index);

    setTask(tasks[index].text);

  };





  const updateTask=()=>{


    setTasks(

      tasks.map((item,index)=>

        index===editIndex

        ?
        {...item,text:task}

        :
        item

      )

    );


    setTask("");

    setEditIndex(null);


  };





  const filteredTasks = tasks.filter((item)=>{

    if(filter==="completed")
      return item.completed;


    if(filter==="pending")
      return !item.completed;


    return true;

  });





  return (

    <div className="min-h-screen bg-gray-100 flex justify-center items-center">


      <div className="bg-white p-8 rounded-xl shadow-lg w-96">


        <h1 className="text-3xl font-bold text-center mb-5">
          My Todo App
        </h1>



        <div className="flex gap-2">


        <input

          className="border p-2 rounded flex-1"

          placeholder="Enter task"

          value={task}

          onChange={(e)=>setTask(e.target.value)}

        />


        <button

        className="bg-blue-500 text-white px-4 rounded"

        onClick={editIndex!==null ? updateTask : addTask}

        >

        {editIndex!==null ? "Update" : "Add"}

        </button>


        </div>




        <div className="flex justify-between mt-5">


        <button onClick={()=>setFilter("all")}>
          All
        </button>


        <button onClick={()=>setFilter("completed")}>
          Completed
        </button>


        <button onClick={()=>setFilter("pending")}>
          Pending
        </button>


        </div>





        <h2 className="text-xl mt-5">
          Tasks
        </h2>





        {
          filteredTasks.map((item,index)=>(


            <div 
            key={index}
            className="flex justify-between items-center mt-3"
            >


            <div>


            <input

            type="checkbox"

            checked={item.completed}

            onChange={()=>completeTask(index)}

            />



            <span className="ml-2">

            {item.text}

            </span>


            </div>




            <div className="flex gap-2">


            <button

            className="bg-green-500 text-white px-2 rounded"

            onClick={()=>editTask(index)}

            >

            Edit

            </button>




            <button

            className="bg-red-500 text-white px-2 rounded"

            onClick={()=>deleteTask(index)}

            >

            Delete

            </button>


            </div>



            </div>


          ))
        }



      </div>


    </div>

  )

}


export default App;