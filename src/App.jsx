import React, {useState} from "react"

function App(){
    const[email, setEmail]=useState("")
    const[password, setPassword]=useState("")
    const[error, setError]=useState("")

    const handleSubmit =(e) =>{
       e.preventDefault()

        if(password.length<8){
            setError("Need 8 Chaacters")
        }
        if(!/[A-Z]/.test(password)){
            setError("Need upper Case")
        }
        if(!/[a-z]/.test(password)){
            setError("Need lower Case")
        }
        setError("")
        alert("Login successfull")

    }

    return(
        <form onSubmit={handleSubmit}>
            <h2>Login</h2>
            <input
            type="email"
            placeholder="enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}/>
                <br/>
            <input
            type="password"
            placeholder="enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}/>
                <br/>
            <button type="submit">login</button>
                <br/>
            {error && <p style={{color :"red"}}>{error}</p>}
        </form>
    )
}
export default App















