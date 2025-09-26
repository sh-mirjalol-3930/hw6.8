import React, { useEffect } from "react";
import axios from "axios";
import { useUsers } from "./hooks/useUsers";

const API_URL = "https://68ca8081430c4476c349bc0a.mockapi.io/hwTodoList/users";

const App = () => {
  const { state, dispatch } = useUsers();

  useEffect(() => {
    axios.get(API_URL).then(res =>
      dispatch({ type: "setUsers", payload: res.data })
    );
  }, []);

  const saveUser = async () => {
    if (!state.name.trim() || !state.contact.trim()) return;

    if (state.editingId) {
      const res = await axios.put(`${API_URL}/${state.editingId}`, {
        name: state.name,
        contact: state.contact,
      });
      dispatch({ type: "update", payload: res.data });
    } else {
      const res = await axios.post(API_URL, {
        name: state.name,
        contact: state.contact,
      });
      dispatch({ type: "add", payload: res.data });
    }
  };

  const del = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    dispatch({ type: "delete", payload: id });
  };

  return (
    <div className="container">
      <h1 className="font-mono py-[10px] text-[20px] font-[900] text-gray-600">CRUD</h1>
      <div className="flex justify-between items-baseline">
        <div className="flex flex-col items-baseline gap-[10px]">
          <input className="w-[550px] px-[20px] bg-[#bbbbf3] rounded-[8px] text-[black] py-[10px]" value={state.name} onChange={(e) => dispatch({ type: "setField", field: "name", value: e.target.value })}placeholder="Name"/>
          <input className="w-[550px] px-[20px] bg-[#bbbbf3] rounded-[8px] text-[black] py-[10px]" value={state.contact} onChange={(e) => dispatch({ type: "setField", field: "contact", value: e.target.value }) } placeholder="Contact"/>
          <button onClick={saveUser} className="bg-blue-500 text-white px-[20px] rounded-[8px] py-[5px]">{state.editingId ? "Update" : "Add +"}</button>
        </div>
    
          <ul className="flex flex-col gap-[10px]">
            {state.users.map((user) => (
              <li key={user.id} className="w-[600px] justify-between px-[10px] pl-[20px] flex items-center bg-[#bbbbf3] rounded-[8px] text-[black] py-[5px]">
                <div className="flex items-center gap-[10px]">
                  <b>{user.name}</b> 
                  <p className="text-gray-800">{user.contact}</p>
                </div>
                <div className="flex items-center gap-[10px]">
                  <button onClick={() => dispatch({ type: "edit", payload: user })} className="ml-auto bg-green-500 text-white px-[20px] rounded-[8px] py-[5px]">Edit</button>
                  <button onClick={() => del(user.id)} className="ml-auto bg-red-500 text-white px-[20px] rounded-[8px] py-[5px]">Delete</button>
                </div>
              </li>
            ))}
          </ul>
      </div>
    </div>
  );
};

export default App;
