import { useState } from "react"
import { Link } from "react-router-dom";
import Header from "../Header/Header";

interface LoginProps {
    onLogin: (email: string, password: string) => void;
    submitError: string | null;
};

export default function Login({onLogin, submitError}: LoginProps) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleSubmit(e: React.SyntheticEvent){
        e.preventDefault()
        onLogin(email, password);
    }
    return (
    <div className="login__page">
     <Header linkText="Regístrate" linkRoute="/signup"/>
     <h2 className="login__title">Inicia sesión</h2>
     <form className="login__form" onSubmit={handleSubmit}>
        <input
         type="email"
         className="popup__input login__input"
         placeholder="Correo electrónico"
         value={email}
         onChange={(e) => setEmail(e.target.value)}
        />
        <input
         type="password"
         className="popup__input login__input" 
         placeholder="Contraseña"
         value={password}
         onChange={(e) => setPassword(e.target.value)}
        />
        <button 
         type="submit" className="popup__button popup__button_type_login">Inicia sesión</button>
         {submitError && <p className="form__error">{submitError}</p>}
     </form>
     <p className="login__text">¿Aún no eres miembro?{" "}
        <Link to="/signup" className="login__link">Regístrate aquí</Link>
     </p>
    </div>
    )
};