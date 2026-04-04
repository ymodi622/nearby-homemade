import { createContext, useState } from "react";

export const Context = createContext({});

export const Provider = ({ children }) => {
    const [loadingCounter, setLoadingCounter] = useState(0);

    return (
        <Context.Provider value={{
            loadingCounter,
            setLoadingCounter,
        }}>
            {children}
        </Context.Provider>
    );
};

export default Context;