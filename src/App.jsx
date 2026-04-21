import { useState } from "react"
import Card from "./components/Card"

function App(){
  const[details,setDetails]=useState("Nune")
  return(
    <>
    {
      details=="Nune"?<Card name="Vyshu" age={21} city="cjm" batch="68r"/>:<Card name="Nune" age={22} city="Hyd" batch="68r"/>
    }
    <Card name="Vyshu" age={21} city="cjm" batch="68r"/>
    <Card name="Nune" age={22} city="Hyd" batch="68r"/>
    <button onClick={()=>setDetails(details=="Nune"?"Vyshu":"Nune")}>
      {details=="Nune"?"Vyshu":"Nune"}
    </button>
    </>
  )
}

export default App