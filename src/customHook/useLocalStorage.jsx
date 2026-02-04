import { useState } from "react";

const useLocalStorage =(key)=>{
    const[data1,setData]=useState(localStorage.getItem(key));
    function localSetData(data){
            setData(data);
            localStorage.setItem(key,data);
    }

    return (
        [data1,localSetData]
    )
}

export default useLocalStorage;