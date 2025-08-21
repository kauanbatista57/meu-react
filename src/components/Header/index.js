import "./Header.css";
import {Link} from "react-router-dom";
function Header(){
    return(
        <header>
            <Link className="logo" to="/">Prime flix</Link>
            <Link className="favoritos" to="/favoritos">Meus filmes favoritos</Link>
        </header>
    )
}

export default Header;