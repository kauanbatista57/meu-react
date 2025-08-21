import { use, useEffect, useState} from 'react';
import { useParams, useNavigate } from 'react-router-dom'
import "./filme-info.css";
import api from '../../services/api';

function Filmes() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ filme, setFilme] = useState({});
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    async function loadFilme() {
     await api.get(`/movie/${id}`,{
       params:{
          api_key:"52bcb12769f88879c445b1ea17052bb2",
          language:"pt-BR",
       }
     })
     .then((response)=>{
        setFilme(response.data);
        setLoading(false);
     })
     .catch(()=>{
       console.log("Filme não encontrado");
       navigate("/", { replace: true });
       return;
     })
    }
    loadFilme();

    return () => {
      console.log("Componente desmontado");
    };
  }, [navigate, id]);

  function salvarFilme() {
    const minhaLista = localStorage.getItem("@primeflix");

    let filmesSalvos = JSON.parse(minhaLista) || [];

    const hasFilme = filmesSalvos.some((filmesSalvo) => filmesSalvo.id === filme.id);

    if(hasFilme) {
      alert("Filme já esta na lista!");
      return;
    }
    filmesSalvos.push(filme);
    localStorage.setItem("@primeflix", JSON.stringify(filmesSalvos));
    alert("Filme salvo com sucesso!");
  }

  if(loading){
    return (
      <div className="filme-info">
        <h1>Carregando...</h1>
      </div>
    );
  }
  return (
    <div className="filme-info">
      <h1>{filme.title}</h1>
      <img src={`https://image.tmdb.org/t/p/original/${filme.backdrop_path}`} alt={filme.title}></img>
      <h3>Sinopse</h3>
      <span>{filme.overview}</span>

      <strong>Avaliação: {filme.vote_average} / 10</strong>

      <div className="area-buttons">
          <button onClick={salvarFilme}>Salvar</button>
          <button>
            <a target="blank" rel="external" href={`https://www.youtube.com/results?search_query=${filme.title} trailer`}>Trailer</a>
          </button>
      </div>
    </div>
  );
}

export default Filmes;
