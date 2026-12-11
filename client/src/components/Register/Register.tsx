import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../Header/Header";

interface RegisterProps {
    onRegister: (email: string, password: string) => void;
    submitError: string | null;
};

export default function Register({onRegister, submitError}: RegisterProps) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleSubmit(e: React.SyntheticEvent){
        e.preventDefault()
        onRegister(email, password);
    }

    return (
    <div className="register__page">
     <Header linkText="Iniciar sesión" linkRoute="/signin"/>
     <h2 className="register__title">Regístrate</h2>
     <form className="register__form" onSubmit={handleSubmit}>
        <input
         type="email"
         className="popup__input register__input"
         placeholder="Correo electrónico"
         value={email}
         onChange={(e) => setEmail(e.target.value)}
        />
        <input
         type="password"
         className="popup__input register__input"
         placeholder="Contraseña"
         value={password}
         onChange={(e) => setPassword(e.target.value)}
        />
        <button 
         type="submit" className="popup__button popup__button_type_register">Regístrate</button>
         {submitError && <p className="form__error">{submitError}</p>}
     </form>
     <p className="register__text">¿Ya eres miembro?{" "}
        <Link to="/signin" className="register__link">Inicia sesión aquí</Link>
     </p>
    </div>
    )
};