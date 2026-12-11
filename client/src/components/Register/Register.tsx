import { useState } from "react";

interface RegisterProps {
    onRegister: (email: string, password: string) => void;
};

export default function Register({onRegister}: RegisterProps) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleSubmit(e: React.SyntheticEvent){
        e.preventDefault()
        onRegister(email, password);
    }

    return (
        <form onSubmit={handleSubmit}>
        <input
         type="email"
         value={email}
         onChange={(e) => setEmail(e.target.value)}
        />
        <input
         type="password"
         value={password}
         onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Registrarse</button>
    </form>
    )
};