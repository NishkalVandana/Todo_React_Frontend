import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { apiRequest } from "../utils/api"

function Dashboard(){

    const [Tasks, setTasks] = useState([])
    const [newtask, setNewTask] = useState("")
    const [priority, setPriority] = useState("Low")
    const navigate = useNavigate()

    const sortedTasks = [...Tasks].sort((a, b) => {
        const priorityOrder = {
            "High": 1,
            "Medium": 2,
            "Low": 3
        }
        return priorityOrder[a.priority] - priorityOrder[b.priority]
    })

    // GET TASKS
    useEffect(() => {
        const fetchtask = async () => {

            const response = await apiRequest("/api/tasks", {
                method: "GET"
            })

            if (!response || !response.ok) {
                navigate("/login")
                return
            }

            const data = await response.json()
            setTasks(Array.isArray(data) ? data : [])
        }

        fetchtask()
    }, [])

    // DELETE TASK
    const handleDelete = async (id) => {

        const response = await apiRequest(`/api/tasks/${id}`, {
            method: "DELETE"
        })

        if (!response || !response.ok) {
            navigate("/login")
            return
        }

        setTasks(prev =>
            prev.filter(task => task.id !== id)
        )
    }

    // ADD TASK
    const handleAddTask = async (e) => {
        e.preventDefault()

        if (!newtask.trim()){
            alert("Task can't be empty")
            return
        }

        const response = await apiRequest("/api/tasks", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                task: newtask,
                priority: priority
            })
        })

        if (!response || !response.ok) {
            navigate("/login")
            return
        }

        const data = await response.json()

        setTasks(prev => [...prev, data])
        setNewTask("")
        setPriority("Low")
    }

    // UPDATE TASK
    const toggleStatus = async (task) => {

        const response = await apiRequest(`/api/tasks/${task.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                status: !task.status
            })
        })

        if (!response || !response.ok) {
            navigate("/login")
            return
        }

        const updatedTask = await response.json()

        setTasks(prev =>
            prev.map(t =>
                t.id === updatedTask.id ? updatedTask : t
            )
        )
    }
    const handleLogout = async () => {

        const refreshToken = localStorage.getItem("refresh_token")
    
        if (refreshToken) {
            try {
                await fetch(`${import.meta.env.VITE_API_URL}/api/logout`, {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${refreshToken}`
                    }
                })
            } catch (error) {
                console.error("Logout error:", error)
            }
        }
    
        localStorage.clear()
        navigate("/login")
    }

    return(
        <div className="min-h-screen flex flex-col items-center bg-gray-100 p-6">
            
            <h1 className="font-semibold text-3xl mb-8">Your Tasks</h1>
            <button
                onClick={handleLogout}
                className="absolute top-5 right-5 bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition"
            >
                Logout
            </button>

            <div className="flex flex-col gap-4 w-full max-w-md max-h-[400px] overflow-y-auto">
                
                {sortedTasks.length === 0 ? (
                   <div className="bg-white shadow-md rounded-2xl p-12 text-center text-gray-500 w-full">
                       <p className="text-xl font-semibold">No tasks yet 🚀</p>
                       <p className="text-sm mt-3 text-gray-400">
                           Start by creating your first task.
                       </p>
                   </div>
                ) : (
                sortedTasks.map((t) => (
                    <div key={t.id}
                        className={`w-full flex rounded-xl bg-white items-center justify-between shadow-lg p-3 gap-2 border-l-4
                        ${t.priority === "High" ? "border-red-400" :
                          t.priority === "Medium" ? "border-yellow-400" :
                          "border-green-400"}`}
                    >
                        <p className="flex-1 text-center">
                            {t.task}
                        </p>

                        <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase">
                            {t.priority}
                        </span>

                        <button
                            onClick={() => handleDelete(t.id)}
                            className="bg-red-500 px-4 py-2 rounded-2xl text-white"
                        >
                            Delete
                        </button>

                        <button
                            onClick={() => toggleStatus(t)}
                            className={`px-4 py-2 rounded-2xl text-white
                            ${t.status ? "bg-green-500" : "bg-gray-400"}`}
                        >
                            {t.status ? "Completed" : "Mark Done"}
                        </button>
                    </div>
                )))}
            </div>

            <div className="w-full max-w-md mt-6 p-5 bg-linear-to-r from-cyan-500 to-blue-500">
                <form
                    onSubmit={handleAddTask}
                    className="bg-white shadow-md rounded-2xl p-6 flex flex-col gap-4"
                >
                    <input
                        type="text"
                        value={newtask}
                        placeholder="Enter task..."
                        onChange={(e)=>setNewTask(e.target.value)}
                        className="border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />

                    <select
                        value={priority}
                        onChange={(e)=>setPriority(e.target.value)}
                        className="border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>

                    <button
                        type="submit"
                        className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-xl transition duration-200"
                    >
                        Add Task
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Dashboard