import { useState } from "react"
import {useNavigate } from "react-router-dom"
import { Link } from "react-router-dom"
function Login(){

    const [email,setemail]=useState("")
    const [password,setpassword]=useState("")
    const navigate=useNavigate()
    const handleSubmit = async (e) => {
        e.preventDefault()
        const respone=await fetch("https://flaskapi-1-2f79.onrender.com/api/login",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({
                email,
                password
            })
        })
    const data=await respone.json()
    if (respone.status==401) {
        console.log("Login failed:", data);
        alert(data.error || "Invalid Credentials");
        navigate("/login");
        return; 
    }      
    console.log("Recieved:", data)  
    console.log("Successful login")
    localStorage.setItem("access_token", data.access_token)
    localStorage.setItem("refresh_token", data.refresh_token)
    navigate("/dashboard")
    console.log(localStorage.getItem("refresh_token"))
    }
    return(
        <div className="h-screen flex items-center justify-center">
        <div className="p-8 rounded-xl shadow-lg w-full max-w-md bg-purple-100">
            <h1 className="text-center font-bold text-2xl">Login</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4
">              <div className="flex flex-col">
                    <label>Email:</label>
                    <input type="email" name="username" id="username" className="w-full p-2 border rounded-md"
                    value={email} onChange={(e)=>setemail(e.target.value)}/>
                </div>
                <div className="flex flex-col">
                    <label>Password:</label>
                    <input type="password" name="password" id="password" className="w-full p-2 border rounded-md"
                    value={password} onChange={(e)=>setpassword(e.target.value)}/> 
                </div>
                <button type="submit" className="px-4 py-2 rounded-md text-black bg-blue-300 hover:bg-blue-600 active bg-blue-100">Submit</button>
                <p>Don't Have Account?&nbsp;
                <Link className="text-blue-600" to="/register">Register</Link>
                </p>
                
            </form>
            </div>
        </div>
    )
}

export default Login