import { useReducer } from "react";

const initialState = {
  users: [],
  name: "",
  contact: "",
  editingId: null,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "setField":
      return { ...state, [action.field]: action.value };

    case "setUsers":
      return { ...state, users: action.payload };

    case "add":
      return {
        ...state,
        users: [...state.users, action.payload],
        name: "",
        contact: "",
      };

    case "update":
      return {
        ...state,
        users: state.users.map(u =>
          u.id === action.payload.id ? action.payload : u
        ),
        name: "",
        contact: "",
        editingId: null,
      };

    case "delete":
      return {
        ...state,
        users: state.users.filter(u => u.id !== action.payload),
      };

    case "edit":
      return {
        ...state,
        name: action.payload.name,
        contact: action.payload.contact,
        editingId: action.payload.id,
      };

    default:
      return state;
  }
};

export const useUsers = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return { state, dispatch };
};
