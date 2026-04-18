import { useEffect, useState } from 'react'
import './pages.css'
import './Pokemons.css'

const getDetails = async (list) => {
  return Promise.all(
    list.map(async (pokemon) => {
      const res = await fetch(pokemon.url)
      return res.json()
    })
  )
}

const fetchPokemonsList = async () => {
  const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=12')

  if (!response.ok) throw new Error('No se pudieron obtener los pokemons')

  const data = await response.json()
  return getDetails(data.results)
}

const Pokemons = () => {
  const [pokemons, setPokemons] = useState([])
  const [allPokemons, setAllPokemons] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [searchTerm, setSearchTerm] = useState('')

  // Al montar, traemos la lista completa de pokemons
  useEffect(() => {
    const loadAllPokemons = async () => {
      try {
        const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=1300')
        const data = await res.json()
        setAllPokemons(data.results)
      } catch (error) {
        console.log(error)
      }
    }
    loadAllPokemons()
  }, [])

  // Carga inicial: la lista de los pokemons
  const getPokemons = async () => {
    setLoading(true)
    setError('')
    try {
      const details = await fetchPokemonsList()
      setPokemons(details)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Filtra la lista completa por nombre parcial y trae sus detalles
  const searchPokemon = async () => {
    const term = searchTerm.trim().toLowerCase()

    if (!term) {
      getPokemons()
      return
    }

    const matches = allPokemons
      .filter((p) => p.name.includes(term))
      .slice(0, 12)

    if (matches.length === 0) {
      setPokemons([])
      setError(`No se encontraron pokemons con "${searchTerm}"`)
      return
    }

    setLoading(true)
    setError('')
    try {
      const details = await getDetails(matches)
      setPokemons(details)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const loadPokemons = async () => {
      try {
        const details = await fetchPokemonsList()
        setPokemons(details)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    void loadPokemons()
  }, [])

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
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && searchPokemon()}
        />
        <button className="search-bar__btn" onClick={searchPokemon}>
          Buscar
        </button>
        <button className="search-bar__btn search-bar__btn--reset" onClick={() => { setSearchTerm(''); getPokemons() }}>
          Reset
        </button>
      </div>

      {loading && <p className="feedback">Cargando pokemons...</p>}
      {error && <p className="feedback feedback--error">{error}</p>}

      {!loading && !error && (
        <ul className="pokemon-grid">
          {pokemons.map((pokemon) => (
            <li key={pokemon.id} className="pokemon-card">
              <img
                className="pokemon-card__img"
                src={pokemon.sprites.front_default}
                alt={pokemon.name}
              />
              <p className="pokemon-card__name">{pokemon.name}</p>
              <div className="pokemon-card__types">
                {pokemon.types.map((t) => (
                  <span key={t.type.name} className="pokemon-card__type">
                    {t.type.name}
                  </span>
                ))}
              </div>
              <p className="pokemon-card__desc">
                {pokemon.abilities.map((a) => a.ability.name).join(', ')}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default Pokemons
