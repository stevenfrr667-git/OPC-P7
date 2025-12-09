function Article({ title, text }) {
  return (
    <article className="logement-article">
      <div className="logement-article-header">
        <h2 className="logement-article-title">{title}</h2>
        <span className="logement-article-arrow">⌃</span>
      </div>
      <div className="logement-article-body">
        <p>{text}</p>
      </div>
    </article>
  );
}

export default Article;
