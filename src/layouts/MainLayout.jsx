import { Outlet } from "react-router-dom"
import './MainLayout.css'
import Navbar from '../components/Navbar/Navbar'

const MainLayout = () => {
    return (
        <div className="main-layout">
            <Navbar />
            {/* El componente Outlet es un espacio reservado donde se renderizarán los componentes */}
            <Outlet />
        </div>
    )
}

export default MainLayout;