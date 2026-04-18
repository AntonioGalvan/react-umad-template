import { useEffect, useState } from 'react'
import Article from '../components/Article/Article'
import './pages.css'

const Posts = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // useEffect ejecuta este bloque cuando el componente se monta por primera vez.
  // El arreglo [] como dependencia indica: "solo una vez".
  useEffect(() => {
    // async permite usar await dentro de la funcion.
    // Eso hace que el codigo asincrono se lea de forma mas clara, como pasos secuenciales.
    const getPosts = async () => {
      try {
        // fetch hace una peticion HTTP GET a esta URL y devuelve una Promesa.
        // Al resolver, obtenemos un objeto Response con metadatos de la respuesta.
        //Await hace que el codigo espere hasta que la promesa se resuelva y asigna el resultado a response.
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10')

        // response trae datos como:
        // - ok: true/false segun si el status fue exitoso (200-299)
        // - status: codigo HTTP (200, 404, 500, etc.)
        // - headers: encabezados de la respuesta
        // - body: contenido de la respuesta (aun sin parsear)
        console.log(response)

        if (!response.ok) {
          throw new Error('No se pudieron obtener los posts')
        }

        // response.json() lee el stream de bytes del body y lo convierte de JSON a objeto/array de JavaScript.
        // Tambien devuelve una Promesa, por eso usamos await.
        //Una promesa es un objeto que representa la eventual finalización (o falla) de una operación asincrónica y su valor resultante.
        const data = await response.json()
        setPosts(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    getPosts()
  }, [])

  return (
    <section className="page">
      <div className="page__heading">
        <h1>Posts</h1>
        <p>Listado de publicaciones desde JSONPlaceholder.</p>
      </div>

      {loading && <p className="feedback">Cargando posts...</p>}
      {error && <p className="feedback feedback--error">{error}</p>}

      {!loading && !error && (
        <div className="grid-cards">
          {posts.map((post) => (
            <Article
              key={post.id}
              tag={`Post #${post.id}`}
              title={post.title}
              text={post.body}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default Posts
