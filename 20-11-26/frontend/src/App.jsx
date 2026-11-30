import { useEffect, useState } from "react";
import axios from "axios"

function App() {

  const API = "http://localhost:3000";

  const [data,setdata] = useState({});

useEffect(() => {
    axios.get(API).then((response) => {
        setdata(response.data);
    });
}, [data]);


  return (
    <>
      <h1>hello</h1>
    </>
  )
}

export default App
