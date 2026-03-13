"use client"
import { useEffect, useState } from "react"

const Todo =()=>{
   const [todos, setTodos] = useState([])
    const url ="https://jsonplaceholder.typicode.com/todos";
    
    useEffect(()=>{
        const fetchTodo = async() =>{
            const res = await fetch (url);
            const data = await res.json()
            console.log(data) // debug ว่าข้อมูลส่งมาได้จริง
            setTodos(data);
        };
        fetchTodo();
    },[]);

    return (
        <ul>
           {todos.map((todo)=>(<li key={todo.id}>{todo.title}</li>))}
        </ul>
    )

}

const User = () => {
    const [users, setUsers] = useState([])
    const url ="https://jsonplaceholder.typicode.com/users";

    useEffect(()=>{
        const fetchUser = async() =>{
            const res = await fetch (url);
            const data = await res.json()
            console.log(data) // debug ว่าข้อมูลส่งมาได้จริง
            setUsers(data);
        };
        fetchUser();
    },[]);

    return (
        <ul>
           {users.map((user)=>(<li key={user.id}>{user.name}</li>))}
        </ul>
    )

}

const UserPage = () => {
  return (
    <>
        <h1 className="text-2xl font-bold mb-4">Users</h1>
        <User></User>
        <h1 className="text-2xl font-bold mb-4">Todos</h1>
        <Todo></Todo>
    </>
  )
}
export default UserPage