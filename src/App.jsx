import Dashboard from "./pages/dashboard"
import Login from "./pages/Login"
import Register from "./pages/register";
import {Routes,Route} from "react-router-dom"
import Protect from "./components/ProtectedRoute";
import Home from "./pages/Homepage";
function App() {
  const isLogin = false

  return (
    <>
      <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/login" element={<Login/>}></Route>
          <Route path="/register" element={<Register/>}></Route>
          <Route path="/dashboard" element={<Protect>
            <Dashboard/></Protect>} />
      </Routes>
    </>
  )
}

export default App
