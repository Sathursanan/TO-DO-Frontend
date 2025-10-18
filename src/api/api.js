

import axios from "axios";

const API_URL = "http://localhost:3000/"; 


 const getAllTodos = () => axios.get(`${API_URL}task`);


 const createTodo = (todo) => axios.post(`${API_URL}task`, todo);


 const deleteTodo = (id) => axios.delete(`${API_URL}task/${id}`);


 const updateTodo = (id, updatedTodo) =>
  axios.put(`${API_URL}task/${id}`, updatedTodo);

 export{getAllTodos,createTodo,deleteTodo,updateTodo};