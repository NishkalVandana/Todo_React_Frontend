import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"

function Login() {

    const [email, setemail] = useState("")
    const [password, setpassword] = useState("")
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!email || !password) {
            alert("Please enter email and password")
            return
        }

        try {
            setLoading(true)

            const response = await fetch(
                "https://todobackend-production-05d2.up.railway.app/api/login",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email, password })
                }
            )

            const data = await response.json()

            if (!response.ok) {
                alert(data.error || "Invalid Credentials")
                setLoading(false)
                return
            }

            localStorage.setItem("access_token", data.access_token)
            localStorage.setItem("refresh_token", data.refresh_token)

            navigate("/dashboard")

        } catch (error) {
            console.error("Login error:", error)
            alert("Server is waking up... please wait and try again.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="h-screen flex items-center justify-center">
            <div className="p-8 rounded-xl shadow-lg w-full max-w-md bg-purple-100">
                <h1 className="text-center font-bold text-2xl">Login</h1>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                    <div className="flex flex-col">
                        <label>Email:</label>
                        <input
                            type="email"
                            className="w-full p-2 border rounded-md"
                            value={email}
                            onChange={(e) => setemail(e.target.value)}
                        />
                    </div>

                    <div className="flex flex-col">
                        <label>Password:</label>
                        <input
                            type="password"
                            className="w-full p-2 border rounded-md"
                            value={password}
                            onChange={(e) => setpassword(e.target.value)}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className={`px-4 py-2 rounded-md text-black 
                        ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-300 hover:bg-blue-600"}`}
                    >
                        {loading ? "Logging in..." : "Submit"}
                    </button>

                    <p>
                        Don't Have Account?{" "}
                        <Link className="text-blue-600" to="/register">
                            Register
                        </Link>
                    </p>

                </form>
            </div>
        </div>
    )
}

export default Login