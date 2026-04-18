import './pages.css'
import './Pokemons.css'

const Pokemons = () => {

  // TODO: Crear estados con useState (pokemons, loading, error, searchTerm)
  // TODO: Usar useEffect para hacer fetch a 'https://pokeapi.co/api/v2/pokemon?limit=12'
  // TODO: Implementar la búsqueda por nombre

  return (
    <section className="page">
      <div className="page__heading">
        <h1>Pokemons</h1>
        <p>Listado de pokemons consumiendo la PokeAPI.</p>
      </div>

      <div className="search-bar">
        <input
          className="search-bar__input"
          type="text"
          placeholder="Buscar pokemon por nombre (ej: pikachu)"
        />
        <button className="search-bar__btn">
          Buscar
        </button>
        <button className="search-bar__btn search-bar__btn--reset">
          Reset
        </button>
      </div>

      {/* TODO: Mostrar mensaje de carga */}
      {/* TODO: Mostrar mensaje de error */}

      <ul className="pokemon-grid">
        {/* TODO: Renderizar los pokemons con .map() */}
        {/* Cada pokemon card tiene esta estructura:
          <li className="pokemon-card">
            <img className="pokemon-card__img" src="..." alt="..." />
            <p className="pokemon-card__name">nombre</p>
            <div className="pokemon-card__types">
              <span className="pokemon-card__type">tipo</span>
            </div>
            <p className="pokemon-card__desc">habilidades</p>
          </li>
        */}
      </ul>
    </section>
  )
}

export default Pokemons
