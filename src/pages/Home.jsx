import Article from '../components/Article/Article'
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
				<Article
					className="card--featured"
					tag="Destacado"
					title="Consumo de APIs"
					text="En la seccion de Posts y pokemons se usa useEffect para hacer fetch a JSONPlaceholder y useState para guardar la respuesta. Despues se renderiza con map."
				/>

				<Article
					tag="Paso 1"
					title="Navega entre rutas"
					text="Usa el menu para cambiar de vista. Cada ruta carga un componente distinto."
				/>

				<Article
					tag="Paso 2"
					title="Practica estados"
					text="Se manejan estados para implementar lógica."
				/>
			</div>
		</section>
	)
}

export default Home
