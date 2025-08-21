import { Link } from "react-router-dom";
import "./erro.css";
function Erro (){
    return(
        <div className="not-found">
        <h1>404</h1>
        <h2>pagina nao encontrada!</h2>
        <Link to="/">Voltar para a pagina de filmes</Link>
        </div>
    );
};

export default Erro;