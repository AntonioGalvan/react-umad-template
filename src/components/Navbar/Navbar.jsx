import './Navbar.css'

const Navbar = () => {

    return (
        <header className="navbar" role="banner">
            <div className="navbar__container">
                <a className="navbar__brand" href="/">
                    TEST APP
                </a>

                <button
                    className="navbar__toggle"
                    type="button"
                    aria-controls="navbar-menu"
                >
                    ☰
                </button>

                <nav
                    id="navbar-menu"
                    className="navbar__nav"
                    aria-label="Navegacion principal"
                >
                    <ul className="navbar__list">
                        <li><a href="/">Home</a></li>
                        <li><a href="/posts">Posts</a></li>
                        <li><a href="/pokemons">Pokemons</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    )
}

export default Navbar