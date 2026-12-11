import logo from '../../images/logo.svg';
import { Link } from "react-router-dom";
import '../../blocks/header.css';


interface HeaderProps{
  linkText?: string;
  linkRoute?: string;
  onLogout?: () => void;
};

function Header({linkText, linkRoute, onLogout}: HeaderProps) {
  return (
    <header className={`header page__section ${linkText ? 'header_type_auth' : ``}`}>
        <img
          alt="Logotipo Around The U.S."
          className="logo header__logo"
          src={logo}
        />
        {linkText && linkRoute && (<p className='header__text'><Link className='header__link' to={linkRoute}>{linkText}</Link></p>)}
        {onLogout && (<p><button onClick={onLogout}>Cerrar sesión</button></p>)}
      </header>
  );
};

export default Header;