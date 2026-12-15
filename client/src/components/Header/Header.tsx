import logo from '../../images/logo.svg';
import { Link } from "react-router-dom";
import '../../blocks/header.css';


interface HeaderProps{
  linkText?: string;
  linkRoute?: string;
  onLogout?: () => void;
  userEmail?: string;
};

function Header({linkText, linkRoute, onLogout, userEmail}: HeaderProps) {
  return (
    <header className={`header page__section ${linkText ? 'header_type_auth' : ``}`}>
        <img
          alt="Logotipo Around The U.S."
          className="logo header__logo"
          src={logo}
        />
        <div className='header__user'>
        {linkText && linkRoute && (<p className='header__text'><Link className='header__link' to={linkRoute}>{linkText}</Link></p>)}
        {userEmail && <p className='header__link'>{userEmail}</p>}
        {onLogout && (<p><button className='header__logout-button' onClick={onLogout}>Cerrar sesión</button></p>)}
        </div>
      </header>
  );
};

export default Header;