import {
  createContext,
  useContext,
  useReducer,
  useState,
  useEffect,
} from "react";
import AppReducer, { initiState } from "./AppReducer";

const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AppReducer, initiState);
  const [search, setSearch] = useState("");
  useEffect(() => {
    localStorage.setItem("basket", JSON.stringify(state.basket));
  }, [state.basket]);
  return (
    <GlobalContext.Provider
      value={{
        basket: state.basket,
        user: state.user,
        dispatch: dispatch,
        search: search,
        setSearch: setSearch,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default GlobalProvider;

export const useAuth = () => {
  return useContext(GlobalContext);
};
