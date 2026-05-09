// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//     </>
//   )
// }

// export default App

// *******


// import { useEffect, useState } from "react";
// import axios from "axios";

// function App() {
//   const [todos, setTodos] = useState([]);
//   const [task, setTask] = useState("");

//   // Fake API URL
//   // const API = "https://jsonplaceholder.typicode.com/todos?_limit=5";
//   // const API = "http://localhost:5000/tasks";


//   // Fetch Todos
//   useEffect(() => {
//     axios
//       .get(API)
//       .then((res) => setTodos(res.data))
//       .catch((err) => console.log(err));
//   }, []);

//   // Add Todo
//   const addTodo = () => {
//     if (!task.trim()) return;

//     const newTodo = {
//       id: Date.now(),
//       title: task,
//       completed: false,
//     };

//     setTodos([newTodo, ...todos]);
//     setTask("");
//   };

//   // Toggle Complete
//   const toggleTodo = (id) => {
//     setTodos(
//       todos.map((todo) =>
//         todo.id === id
//           ? { ...todo, completed: !todo.completed }
//           : todo
//       )
//     );
//   };

//   // Delete Todo
//   const deleteTodo = (id) => {
//     setTodos(todos.filter((todo) => todo.id !== id));
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
//       <div className="w-full max-w-md bg-white/20 backdrop-blur-lg border border-white/30 rounded-3xl shadow-2xl p-6">
        
//         <h1 className="text-3xl font-bold text-white text-center mb-6">
//           Todo App
//         </h1>

//         {/* Input */}
//         <div className="flex gap-3 mb-6">
//           <input
//             type="text"
//             placeholder="Add new task..."
//             value={task}
//             onChange={(e) => setTask(e.target.value)}
//             className="flex-1 px-4 py-3 rounded-xl bg-white/30 text-white placeholder-white/70 outline-none border border-white/30"
//           />

//           <button
//             onClick={addTodo}
//             className="bg-white text-purple-600 px-5 py-3 rounded-xl font-semibold hover:scale-105 transition"
//           >
//             Add
//           </button>
//         </div>

//         {/* Todo List */}
//         <div className="space-y-3">
//           {todos.map((todo) => (
//             <div
//               key={todo.id}
//               className="bg-white/20 border border-white/20 rounded-2xl p-4 flex items-center justify-between"
//             >
//               <div
//                 onClick={() => toggleTodo(todo.id)}
//                 className="flex items-center gap-3 cursor-pointer"
//               >
//                 <div
//                   className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
//                     todo.completed
//                       ? "bg-green-400 border-green-400"
//                       : "border-white"
//                   }`}
//                 >
//                   {todo.completed && (
//                     <span className="text-white text-xs">✓</span>
//                   )}
//                 </div>

//                 <p
//                   className={`text-white ${
//                     todo.completed
//                       ? "line-through opacity-60"
//                       : ""
//                   }`}
//                 >
//                   {todo.title}
//                 </p>
//               </div>

//               <button
//                 onClick={() => deleteTodo(todo.id)}
//                 className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition"
//               >
//                 Delete
//               </button>
//             </div>
//           ))}
//         </div>

//       </div>
//     </div>
//   );
// }

// export default App; 

// *****

// import { useState } from "react";
// import axios from "axios";

// function App() {
//   const [todos, setTodos] = useState([]);
//   const [task, setTask] = useState("");

//   const addTodo = async () => {
//     if (!task.trim()) return;

//     try {
//       // Fake POST Request
//       const res = await axios.post(
//         "https://jsonplaceholder.typicode.com/todos",
//         {
//           title: task,
//           completed: false,
//         }
//       );

//       setTodos([
//         {
//           ...res.data,
//           id: Date.now(),
//         },
//         ...todos,
//       ]);

//       setTask("");
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const deleteTodo = (id) => {
//     setTodos(todos.filter((todo) => todo.id !== id));
//   };

//   const toggleTodo = (id) => {
//     setTodos(
//       todos.map((todo) =>
//         todo.id === id
//           ? { ...todo, completed: !todo.completed }
//           : todo
//       )
//     );
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center p-4">
//       <div className="w-full max-w-md bg-white/20 backdrop-blur-lg p-6 rounded-3xl shadow-2xl">

//         <h1 className="text-3xl font-bold text-white text-center mb-6">
//           Todo App
//         </h1>

//         <div className="flex gap-3 mb-5">
//           <input
//             type="text"
//             placeholder="Enter task..."
//             value={task}
//             onChange={(e) => setTask(e.target.value)}
//             className="flex-1 px-4 py-3 rounded-xl bg-white/30 text-white placeholder-white outline-none"
//           />

//           <button
//             onClick={addTodo}
//             className="bg-white text-purple-600 px-5 rounded-xl font-semibold hover:scale-105 transition"
//           >
//             Add
//           </button>
//         </div>

//         <div className="space-y-3">
//           {todos.map((todo) => (
//             <div
//               key={todo.id}
//               className="bg-white/20 p-4 rounded-2xl flex justify-between items-center"
//             >
//               <div
//                 className="flex items-center gap-3 cursor-pointer"
//                 onClick={() => toggleTodo(todo.id)}
//               >
//                 <div
//                   className={`w-5 h-5 rounded-full border-2 ${
//                     todo.completed
//                       ? "bg-green-400 border-green-400"
//                       : "border-white"
//                   }`}
//                 />

//                 <p
//                   className={`text-white ${
//                     todo.completed ? "line-through opacity-60" : ""
//                   }`}
//                 >
//                   {todo.title}
//                 </p>
//               </div>

//               <button
//                 onClick={() => deleteTodo(todo.id)}
//                 className="bg-red-500 px-3 py-1 rounded-lg text-white"
//               >
//                 Delete
//               </button>
//             </div>
//           ))}
//         </div>

//       </div>
//     </div>
//   );
// }

// export default App;

// ************ 


// import { useEffect, useState } from "react";
// import axios from "axios";

// function App() {
//   // const API = "https://jsonplaceholder.typicode.com/todos";
//   const API = "http://localhost:5000/api/todos";

//   const [todos, setTodos] = useState([]);
//   const [task, setTask] = useState("");
//   const [editId, setEditId] = useState(null);

//   // ================= GET =================
//   useEffect(() => {
//     fetchTodos();
//   }, []);

//   const fetchTodos = async () => {
//     try {
//       const res = await axios.get(`${API}?_limit=5`);
//       setTodos(res.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   // ================= POST =================
//   const addTodo = async () => {
//     if (!task.trim()) return;

//     try {
//       const res = await axios.post(API, {
//         title: task,
//         completed: false,
//       });

//       setTodos([
//         {
//           ...res.data,
//           id: Date.now(),
//         },
//         ...todos,
//       ]);

//       setTask("");
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   // ================= PUT (UPDATE) =================
//   const updateTodo = async () => {
//     try {
//       await axios.put(`${API}/${editId}`, {
//         title: task,
//         completed: false,
//       });

//       setTodos(
//         todos.map((todo) =>
//           todo.id === editId
//             ? { ...todo, title: task }
//             : todo
//         )
//       );

//       setEditId(null);
//       setTask("");
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   // ================= PATCH =================
//   const toggleComplete = async (id, completed) => {
//     try {
//       await axios.patch(`${API}/${id}`, {
//         completed: !completed,
//       });

//       setTodos(
//         todos.map((todo) =>
//           todo.id === id
//             ? { ...todo, completed: !completed }
//             : todo
//         )
//       );
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   // ================= DELETE =================
//   const deleteTodo = async (id) => {
//     try {
//       await axios.delete(`${API}/${id}`);

//       setTodos(todos.filter((todo) => todo.id !== id));
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   // Edit Button
//   const editTodo = (todo) => {
//     setTask(todo.title);
//     setEditId(todo.id);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">

//       <div className="w-full max-w-md bg-white/20 backdrop-blur-lg border border-white/30 rounded-3xl shadow-2xl p-6">

//         <h1 className="text-3xl font-bold text-white text-center mb-6">
//           CRUD Todo App
//         </h1>

//         {/* Input */}
//         <div className="flex gap-3 mb-6">

//           <input
//             type="text"
//             placeholder="Enter task..."
//             value={task}
//             onChange={(e) => setTask(e.target.value)}
//             className="flex-1 px-4 py-3 rounded-xl bg-white/30 text-white placeholder-white outline-none"
//           />

//           {editId ? (
//             <button
//               onClick={updateTodo}
//               className="bg-yellow-400 text-black px-5 rounded-xl font-semibold"
//             >
//               Update
//             </button>
//           ) : (
//             <button
//               onClick={addTodo}
//               className="bg-white text-purple-600 px-5 rounded-xl font-semibold"
//             >
//               Add
//             </button>
//           )}

//         </div>

//         {/* Todos */}
//         <div className="space-y-3">

//           {todos.map((todo) => (
//             <div
//               key={todo.id}
//               className="bg-white/20 border border-white/20 p-4 rounded-2xl flex items-center justify-between"
//             >

//               <div
//                 className="flex items-center gap-3 cursor-pointer"
//                 onClick={() =>
//                   toggleComplete(todo.id, todo.completed)
//                 }
//               >

//                 <div
//                   className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
//                     todo.completed
//                       ? "bg-green-400 border-green-400"
//                       : "border-white"
//                   }`}
//                 >
//                   {todo.completed && (
//                     <span className="text-xs text-white">
//                       ✓
//                     </span>
//                   )}
//                 </div>

//                 <p
//                   className={`text-white ${
//                     todo.completed
//                       ? "line-through opacity-60"
//                       : ""
//                   }`}
//                 >
//                   {todo.title}
//                 </p>

//               </div>

//               <div className="flex gap-2">

//                 <button
//                   onClick={() => editTodo(todo)}
//                   className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg"
//                 >
//                   Edit
//                 </button>

//                 <button
//                   onClick={() => deleteTodo(todo.id)}
//                   className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
//                 >
//                   Delete
//                 </button>

//               </div>

//             </div>
//           ))}

//         </div>

//       </div>
//     </div>
//   );
// }

// export default App; 

// ******************* 

import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const API = "http://localhost:5000/api/todos";

  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");
  const [editId, setEditId] = useState(null);

  // ================= GET =================
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const res = await axios.get(API);
      setTodos(res.data);
    } catch (error) {
      console.log("GET Error ❌", error);
    }
  };

  // ================= POST =================
  const addTodo = async () => {
    if (!task.trim()) return;

    try {
      const res = await axios.post(API, {
        title: task,
        completed: false,
      });

      setTodos([res.data, ...todos]);
      setTask("");
    } catch (error) {
      console.log("POST Error ❌", error);
    }
  };

  // ================= UPDATE (PUT) =================
  const updateTodo = async () => {
    try {
      const res = await axios.put(`${API}/${editId}`, {
        title: task,
      });

      setTodos(
        todos.map((todo) =>
          todo._id === editId ? res.data : todo
        )
      );

      setEditId(null);
      setTask("");
    } catch (error) {
      console.log("UPDATE Error ❌", error);
    }
  };

  // ================= TOGGLE (PATCH) =================
  const toggleComplete = async (id, completed) => {
    try {
      const res = await axios.patch(`${API}/${id}`, {
        completed: !completed,
      });

      setTodos(
        todos.map((todo) =>
          todo._id === id ? res.data : todo
        )
      );
    } catch (error) {
      console.log("PATCH Error ❌", error);
    }
  };

  // ================= DELETE =================
  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);

      setTodos(todos.filter((todo) => todo._id !== id));
    } catch (error) {
      console.log("DELETE Error ❌", error);
    }
  };

  // ================= EDIT =================
  const editTodo = (todo) => {
    setTask(todo.title);
    setEditId(todo._id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">

      <div className="w-full max-w-md bg-white/20 backdrop-blur-lg border border-white/30 rounded-3xl shadow-2xl p-6">

        <h1 className="text-3xl font-bold text-white text-center mb-6">
          CRUD Todo App
        </h1>

        {/* INPUT */}
        <div className="flex gap-3 mb-6">

          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter task..."
            className="flex-1 px-4 py-3 rounded-xl bg-white/30 text-white outline-none"
          />

          {editId ? (
            <button
              onClick={updateTodo}
              className="bg-yellow-400 px-5 rounded-xl font-semibold"
            >
              Update
            </button>
          ) : (
            <button
              onClick={addTodo}
              className="bg-white text-purple-600 px-5 rounded-xl font-semibold"
            >
              Add
            </button>
          )}

        </div>

        {/* LIST */}
        <div className="space-y-3">

          {todos.map((todo) => (
            <div
              key={todo._id}
              className="bg-white/20 p-4 rounded-2xl flex justify-between items-center"
            >

              <div
                className="flex items-center gap-3 cursor-pointer"
                onClick={() =>
                  toggleComplete(todo._id, todo.completed)
                }
              >

                <div
                  className={`w-5 h-5 rounded-full border-2 ${
                    todo.completed
                      ? "bg-green-400 border-green-400"
                      : "border-white"
                  }`}
                />

                <p
                  className={`text-white ${
                    todo.completed
                      ? "line-through opacity-60"
                      : ""
                  }`}
                >
                  {todo.title}
                </p>

              </div>

              <div className="flex gap-2">

                <button
                  onClick={() => editTodo(todo)}
                  className="bg-blue-500 px-3 py-1 rounded-lg text-white"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteTodo(todo._id)}
                  className="bg-red-500 px-3 py-1 rounded-lg text-white"
                >
                  Delete
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default App;