import { useNavigate } from "react-router-dom"

function Home(){

    const navigate = useNavigate()

    return(
        <div className="min-h-screen w-full flex items-center justify-center bg-gray-100">

            <div className="bg-white shadow-xl rounded-2xl p-10 flex flex-col gap-6 text-center">

                <h1 className="text-3xl font-bold">Welcome 👋</h1>
                <p className="text-gray-500">Manage your tasks efficiently</p>

                <div className="flex gap-4 justify-center">
                    
                    <button 
                        onClick={() => navigate("/register")}
                        className="px-6 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition"
                    >
                        Register
                    </button>

                    <button 
                        onClick={() => navigate("/login")}
                        className="px-6 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600 transition"
                    >
                        Login
                    </button>

                </div>

            </div>

        </div>
    )
}

export default Home