import React, {useState} from "react"

function App(){
    const [color , setColor]=useState("white")

    const handleColor = () =>{
        setColor(color === "black" ? "white" : "black")
    }
    return (
        <div style={
            {backgroundColor : color , 
            width : "100vw" ,
             hieght :"100vh", 
            display:"flex",
             justifyContent:"center",
             alignItems :"center"
             }}>
            <button onClick={handleColor}>Click Me</button>
        </div>
    )
}
export default App