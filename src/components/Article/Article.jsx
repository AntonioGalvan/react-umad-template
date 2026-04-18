// TODO: Importar Article.css

const Article = ({ tag, title, text, className = '' }) => {
  const articleClassName = className ? `card ${className}` : 'card'

  return (
    <article className={articleClassName}>
      <span className="card__tag">{tag}</span>
      <h2 className="card__title">{title}</h2>
      <p className="card__text">{text}</p>
    </article>
  )
}

export default Article