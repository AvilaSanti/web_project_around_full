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
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');

    function handleSubmit(e: React.SyntheticEvent){
        e.preventDefault()
        onLogin(email, password);
    }

    const handleChange = (
     event: React.ChangeEvent<HTMLInputElement>,
     setValue: (value: string) => void,
     setError: (error: string) => void
    ) => {
        const input = event.target;
        setValue(input.value);
        setError(input.validity.valid ? '' : input.validationMessage);
    };

    return (
    <div className="login__page">
     <Header linkText="Regístrate" linkRoute="/signup"/>
     <h2 className="login__title">Inicia sesión</h2>
     <form className="login__form" onSubmit={handleSubmit} noValidate>
        <input
         type="email"
         autoComplete="email"
         className="popup__input login__input"
         placeholder="Correo electrónico"
         value={email}
         onChange={(e) => handleChange(e, setEmail, setEmailError)}
        />
        <span className={`popup__input-error ${emailError ? 'popup__input-error_active' : ''}`}>{emailError}</span>
        <input
         type="password"
         autoComplete="current-password"
         className="popup__input login__input" 
         placeholder="Contraseña"
         value={password}
         required
         minLength={8}
         onChange={(e) => handleChange(e, setPassword, setPasswordError)}
        />
        <span className={`popup__input-error ${passwordError ? 'popup__input-error_active' : ''}`}>{passwordError}</span>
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