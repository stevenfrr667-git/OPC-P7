import { useState } from "react";

function Article({ title, text }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="logement-article">
      <div className="logement-article-header" onClick={() => setOpen(!open)} >
        <h2 className="logement-article-title">{title}</h2>
        <i className={`logement-article-arrow fa-solid fa-chevron-up ${open ? "open" : ""}`}></i>
      </div>
      {open && (
        <div className="logement-article-body">
          <span>{text}</span>
        </div>
      )}
    </article>
  );
}
export default Article;