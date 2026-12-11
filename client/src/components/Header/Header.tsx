import logo from '../../images/logo.svg';
import { Link } from "react-router-dom";
import '../../blocks/header.css';


interface HeaderProps{
  linkText?: string;
  linkRoute?: string;
};

function Header({linkText, linkRoute}: HeaderProps) {
  return (
    <header className={`header page__section ${linkText ? 'header_type_auth' : ``}`}>
        <img
          alt="Logotipo Around The U.S."
          className="logo header__logo"
          src={logo}
        />
        {linkText && linkRoute && (<p className='header__text'><Link className='header__link' to={linkRoute}>{linkText}</Link></p>)}
      </header>
  );
};

export default Header;