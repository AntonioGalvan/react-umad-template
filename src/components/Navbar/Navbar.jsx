import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import './Navbar.css'
import { ChatBubbleOvalLeftIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'


const links = [
    { to: '/', label: 'Home' },
    { to: '/posts', label: 'Posts' },
    { to: '/pokemons', label: 'Pokemons' },
]

const Navbar = () => {

    // ¿Qué es un Hook?
    // Los Hooks nos permiten usar diferentes funcionalidades de React
    // directamente desde nuestros componentes funcionales, como manejar estado,
    // ejecutar efectos secundarios, acceder al contexto, etc.
    // Los hooks siempre empiezan con la palabra "use" (useState, useEffect, etc.).

    // ¿Qué es useState?
    // useState es un Hook de React que nos permite agregar una variable de estado
    // a nuestro componente. Esto significa que el componente puede "recordar"
    // información entre renderizados y reaccionar cuando esa información cambia.

    // ¿Cómo funciona?
    // useState recibe un valor inicial (en este caso false, porque el menú empieza cerrado)
    // y nos devuelve un array con dos cosas:
    //   1. openMenu    → el valor actual del estado (true o false)
    //   2. setOpenMenu → una función para cambiar ese valor
    // Cuando llamamos a setOpenMenu(true), React actualiza openMenu a true
    // y vuelve a renderizar el componente para reflejar el cambio en pantalla.
    const [openMenu, setOpenMenu] = useState(false)

    return (
        <header className="navbar" role="banner">
            <div className="navbar__container">
                <Link className="navbar__brand" to="/" aria-label="Ir a inicio">
                    <ChatBubbleOvalLeftIcon width={24} height={24} />
                    TEST APP
                </Link>

                <button
                    className="navbar__toggle"
                    type="button"
                    aria-controls="navbar-menu"
                    // onClick es una prop de React para manejar el evento click del elemento.
                    // Recibe una funcion (event handler) que React ejecuta cuando el usuario hace clic.
                    // Usamos prev => !prev para invertir el estado tomando siempre el valor
                    // mas reciente de React (es la forma mas segura si hay varias actualizaciones).
                    // Alternativa valida: setOpenMenu(!openMenu), util cuando el cambio es simple.
                    onClick={() => setOpenMenu(prev => !prev)}
                >
                    {openMenu ? <XMarkIcon width={22} height={22} /> : <Bars3Icon width={22} height={22} />}
                </button>

                <nav
                    id="navbar-menu"
                    className={`navbar__nav ${openMenu ? 'navbar__nav--open' : ''}`}
                    aria-label="Navegacion principal"
                >
                    <ul className="navbar__list">
                        {links.map((link) => (
                            <li key={link.to}>
                                <NavLink to={link.to} onClick={() => setOpenMenu(false)}>
                                    {link.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    )
}

export default Navbar