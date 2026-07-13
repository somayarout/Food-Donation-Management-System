import React from "react";
import mapContext from "./mapContext.js";

const MapContextProvider = ({children}) => {
    const [map, setMap] = React.useState(null)
    return(
        <mapContext.Provider value={{map, setMap}}>
        {children}
        </mapContext.Provider>
    )
}

export default MapContextProvider