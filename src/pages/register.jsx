import { Link } from "react-router-dom"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
function Register(){
    const [username,setusername]=useState("")
    const [email,setusermail]=useState("")
    const [password,setuserpassword]=useState("")
    const navigate=useNavigate()
    const handleSubmit = async (e) => {
        e.preventDefault();
    
        try {
            const response = await fetch(
                "https://todobackend-production-05d2.up.railway.app/api/register",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ username, email, password })
                }
            );
    
            const data = await response.json();
    
            if (!response.ok) {
                console.log("Registration failed:", data.error);
                alert(data.error || "Registration failed");
                return;
            }
    
            console.log("Successfully registered:", data);
            navigate("/login")
    
        } catch (error) {
            console.error("Server error:", error);
        }
    };
    return(
        <div className="h-screen flex items-center justify-center">
        <div className="p-8 rounded-xl shadow-lg w-full max-w-md bg-purple-100">
            <h1 className="text-center font-bold text-2xl">Register</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col">
                    <label>Username:</label>
                    <input type="text" name="username" id="username" className="w-full p-2 border rounded-md"
                    value={username} onChange={(e)=>setusername(e.target.value)}/>
                </div>
                <div className="flex flex-col">
                    <label>Email:</label>
                    <input type="email" name="email" id="email" className="w-full p-2 border rounded-md" 
                    value={email} onChange={(e)=>setusermail(e.target.value)}/>
                </div>
                <div className="flex flex-col">
                    <label>Password:</label>
                    <input type="password" name="password" id="password" className="w-full p-2 border rounded-md"
                    value={password} onChange={(e)=>setuserpassword(e.target.value)}/> 
                </div>
                <button type="submit" className="px-4 py-2 rounded-md text-black bg-blue-300 hover:bg-blue-400">Register</button>
                <p>Already have an account?&nbsp;
                <Link className="text-blue-600" to="/login">Login</Link>
                </p>
                
            </form>
            </div>
        </div>
    )
}

export default Register
