import './pages.css'

const Home = () => {
	return (
		<section className="page page--home">
			<div className="hero">
				<p className="hero__eyebrow">React + JSONPlaceholder</p>
				<h1>Bienvenido al dashboard</h1>
				<p className="hero__text">
					Explora posts y pokemons consumiendo una API real.
					Navega entre las secciones usando el menu superior.
				</p>
			</div>

			<h2 className="section-label">Como funciona</h2>

			<div className="home-grid">
				{/* TODO: Usar el componente Article aquí */}
				<article className="card card--featured">
					<span className="card__tag">Destacado</span>
					<h2 className="card__title">Consumo de APIs</h2>
					<p className="card__text">
						En la seccion de Posts y pokemons se usa useEffect para hacer
						fetch a JSONPlaceholder y useState para guardar la respuesta.
						Despues se renderiza con map.
					</p>
				</article>

				<article className="card">
					<span className="card__tag">Paso 1</span>
					<h2 className="card__title">Navega entre rutas</h2>
					<p className="card__text">
						Usa el menu para cambiar de vista. Cada ruta carga un componente distinto.
					</p>
				</article>

				<article className="card">
					<span className="card__tag">Paso 2</span>
					<h2 className="card__title">Practica estados</h2>
					<p className="card__text">
						Se manejan estados para implementar lógica.
					</p>
				</article>
			</div>
		</section>
	)
}

export default Home
