import './pages.css'

const Posts = () => {

  // TODO: Crear estados con useState (posts, loading, error)
  // TODO: Usar useEffect para hacer fetch a 'https://jsonplaceholder.typicode.com/posts?_limit=10'

  return (
    <section className="page">
      <div className="page__heading">
        <h1>Posts</h1>
        <p>Listado de publicaciones desde JSONPlaceholder.</p>
      </div>

      {/* TODO: Mostrar mensaje de carga */}
      {/* TODO: Mostrar mensaje de error */}

      <div className="grid-cards">
        {/* TODO: Renderizar los posts con .map() usando el componente Article */}
      </div>
    </section>
  )
}

export default Posts
