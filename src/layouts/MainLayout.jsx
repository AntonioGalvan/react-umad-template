import './MainLayout.css'
import Navbar from '../components/Navbar/Navbar'
import Home from '../pages/Home'
import Posts from '../pages/Posts'
import Pokemons from '../pages/Pokemons'

const MainLayout = () => {
    return (
        <div className="main-layout">
            <Navbar />
            {/* Aquí van las páginas. Más adelante se reemplazará esto por un sistema de rutas. */}
            <Home />
            {/* <Posts /> */}
            {/* <Pokemons /> */}
        </div>
    )
}

export default MainLayout