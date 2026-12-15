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
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');

    function handleSubmit(e: React.SyntheticEvent){
        e.preventDefault()
        onRegister(email, password);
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
    <div className="register__page">
     <Header linkText="Iniciar sesión" linkRoute="/signin"/>
     <h2 className="register__title">Regístrate</h2>
     <form className="register__form" onSubmit={handleSubmit} noValidate>
        <input
         type="email"
         autoComplete="email"
         className="popup__input register__input"
         placeholder="Correo electrónico"
         value={email}
         onChange={(e) => handleChange(e, setEmail, setEmailError)}
        />
        <span className={`popup__input-error ${emailError ? 'popup__input-error_active' : ''}`}>{emailError}</span>
        <input
         type="password"
         autoComplete="new-password"
         className="popup__input register__input"
         placeholder="Contraseña"
         value={password}
         required
         minLength={8}
         onChange={(e) => handleChange(e, setPassword, setPasswordError)}
        />
        <span className={`popup__input-error ${passwordError ? 'popup__input-error_active' : ''}`}>{passwordError}</span>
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