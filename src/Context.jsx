import { createContext, useState } from "react";

export const Context = createContext({});

export const Provider = ({ children }) => {
    const [loadingCounter, setLoadingCounter] = useState(0);
    const [isOnline, setIsOnline] = useState(true);

    return (
        <Context.Provider value={{
            loadingCounter,
            setLoadingCounter,
            isOnline,
            setIsOnline,
        }}>
            {children}
        </Context.Provider>
    );
};

export default Context;