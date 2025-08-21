import { useEffect, useState} from "react";
import "./favoritos.css";
import { Link } from "react-router-dom";
function Favoritos() {
    const [filmes, setFilmes] = useState([]);

    useEffect(() => {
      const minhaLista = localStorage.getItem("@primeflix");
      setFilmes(JSON.parse(minhaLista) || []);
    }, []);

    function excluirFilme(id) {
        let filtroFilmes = filmes.filter((filme) => {
            return  (filme.id !== id);
        });
        setFilmes(filtroFilmes);
        localStorage.setItem("@primeflix", JSON.stringify(filtroFilmes));
    }

  return (
    <div className="meus-favoritos">
      <h1>Meus Favoritos</h1>
      {filmes.length === 0 && <span>Você não possui filmes salvos</span>}

      <ul>
    {filmes.map((filme) => {
      return(
        <li key={filme.id}>{filme.title}
        <div>
            <Link to={`/filmes/${filme.id}`}>Ver Detalhes</Link>
            <button onClick={() =>excluirFilme(filme.id)}>Excluir</button>
        </div>
        </li>
        
      )
    })}
      </ul>
    </div>
  );
}
export default Favoritos;