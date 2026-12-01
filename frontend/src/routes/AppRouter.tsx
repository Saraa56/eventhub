import { Routes, Route } from "react-router-dom"

import Login from "../pages/Login/Login"
import Register from "../pages/register/Register"
import Dashboard from "../features/dashboard/pages/Dashboard"
import ProtectedRoute from './ProtectedRoute';
import MainLayout from "../components/layaout/MainLayout";
import Home from "../pages/Home/Home";
import LandingLayout from "../components/layaout/LandingLayout";
import Explorer from "../pages/Explorer/Explorer";
import EventDetail from "../pages/EventDetail/EventDetail";
import PendingModule from "../features/dashboard/pages/PendingModule";

function AppRouter(){
    return(
        <Routes>
            <Route element={<LandingLayout/>}>
                <Route path="/" element={<Home/>}/>
                <Route path="/explore" element={<Explorer/>}/>
                <Route path="/events/:id" element={<EventDetail />} />
            </Route>

            <Route path="/login" element={<Login/>}/>
            <Route path="/register" element={<Register />} />
            <Route element={<ProtectedRoute/>} >
                <Route element={<MainLayout />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="events" element={<PendingModule description="Aquí podrás administrar, editar y eliminar tus eventos."/>}/>
                    <Route path="reports" element={<PendingModule description="Consulta estadísticas, indicadores y reportes de tus eventos."/>}/>
                    <Route path="enrolled" element={<PendingModule description="Consulta los eventos en los que estás inscrito."/> }
                    />
                </Route>
            </Route>
        </Routes>
    )
}

export default AppRouter