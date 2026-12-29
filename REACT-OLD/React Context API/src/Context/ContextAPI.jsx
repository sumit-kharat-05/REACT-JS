import { useState } from "react";
import { createContext } from "react";

export const themeContext = createContext();

const ContextAPI = (props) => {
    const [theme, setTheme] = useState('light')
  return (
    <div>
      <themeContext.Provider value={[theme,setTheme]}>{props.children}</themeContext.Provider>
    </div>
  );
};

export default ContextAPI;
