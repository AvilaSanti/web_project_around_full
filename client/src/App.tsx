import Header from './components/Header/Header.tsx';
import Main from './components/Main/Main.tsx';
import Footer from './components/Footer/Footer.tsx';
import { useEffect, useState } from 'react';
import type { UserData, CardData, PopupConfig } from './types/types.ts';
import api from './utils/api.ts';
import CurrentUserContext from './contexts/CurrentUserContext';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute.tsx';
import Login from './components/Login/Login.tsx';
import Register from './components/Register/Register.tsx';
import InfoTooltip from './components/InfoTooltip/InfoTooltip.tsx';
import { login, register, getCurrentUser } from './utils/auth.ts';

function App() {
   const [currentUser, setCurrentUser] = useState<UserData | null>(null);
   const [cards, setCards] = useState<CardData[]>([]);
   const [popup, setPopup] = useState<PopupConfig | null>(null);
   const [loggedIn, setLoggedIn] = useState(false);
   const [submitError, setSubmitError] = useState<string | null>(null);
   const [isInfoTooltipOpen, setIsInfoTooltipOpen] = useState(false);
   const [isSuccess, setIsSuccess] = useState(false);
   const [isCheckingAuth, setIsCheckingAuth] = useState(true);
   const navigate = useNavigate();
   
     useEffect(() => {
     (async () => {
       const token = localStorage.getItem("jwt");
       if(token) {
        api.setToken(token)
       try {
         const [authData, initialCards, userProfile] = await Promise.all([
          getCurrentUser(token),
          api.getInitialCards(),
          api.getUserInfo()
        ]);
         setCurrentUser({...userProfile, email: authData.email});
         setLoggedIn(true)
         setCards(initialCards);
       } catch (error) {
         localStorage.removeItem("jwt")
         console.error(error);
       } finally {
        setIsCheckingAuth(false)
       }
      } else {
        setIsCheckingAuth(false);
      }
    })();
  }, []);

   function handleOpenPopup(popup: PopupConfig): void {
      setPopup(popup);
    }

  function handleClosePopup(): void {
   setPopup(null);
  }

  function handleCloseTooltip(): void {
    setIsInfoTooltipOpen(false);
  }

  const handleLogin = async (email: string, password: string) => {
    try{ 
      const token = await login(email, password);
      localStorage.setItem("jwt", token);
      const userInfo = await api.getUserInfo();
      const initialCards = await api.getInitialCards()
      setLoggedIn(true);
      setCurrentUser({...userInfo, email: email});
      setCards(initialCards);
      navigate("/");
    } catch (err) {
      setSubmitError("Uy, algo salió mal. Por favor, inténtalo de nuevo.");
      setIsInfoTooltipOpen(true);
      setIsSuccess(false);
    }
};

  const  handleRegister = async (email: string, password: string) => {
    try{
    await register(email, password);
    setIsInfoTooltipOpen(true);
    setIsSuccess(true);
    navigate("/signin");
 } catch (err) {
   setSubmitError("Uy, algo salió mal. Por favor, inténtalo de nuevo.");
   setIsInfoTooltipOpen(true);
   setIsSuccess(false);
 }
};

function handleLogout() {
 localStorage.removeItem("jwt");
 setLoggedIn(false);
 setCurrentUser(null);
 navigate("/signin");
};

  const handleCardLike = async (card: CardData) => {
   const isLiked = card.isLiked;
   try {
     const newCard = await api.changeLikeStatus(card._id, isLiked);
     setCards((state) => state.map((c) => c._id === card._id ? newCard : c));
   } catch (error) {
     console.error(error);
  }
};

 const handleCardDelete = async (card: CardData) => {
  try {
    await api.deleteCard(card._id);
    setCards((state) => state.filter((c) => c._id !== card._id));
    handleClosePopup();
  } catch (error) {
    console.error(error);
  }
};

const handleUpdateUser = async (data: Pick<UserData, 'name' | 'about'> ) => {
  try{
   const updatedUser = await api.updateUserInfo(data);
   setCurrentUser(updatedUser);
   handleClosePopup();
  } catch (error) {
   console.error(error);
 }
};

const handleUpdateAvatar = async (avatarUrl: string) => {
  try{
    const updateAvatar = await api.updateAvatar(avatarUrl);
    setCurrentUser(updateAvatar);
    handleClosePopup();
  } catch (error) {
    console.error(error);
  }
};

const handleAddPlaceSubmit = async (name: string, link: string) => {
  try { 
    const newCard  = await api.addNewCard(name, link);
    setCards((state) => [newCard, ...state]);
    handleClosePopup();
  } catch (error) {
    console.error(error);
  }
}

if(isCheckingAuth) {
  return <p>Cargando...</p>;
}
  
  return (
  <CurrentUserContext.Provider value={{ currentUser, handleUpdateUser, handleUpdateAvatar, handleAddPlaceSubmit}}>
    <InfoTooltip isOpen={isInfoTooltipOpen} isSuccess={isSuccess} onClose={handleCloseTooltip}/>
    <Routes>
      <Route path='/' element={ <ProtectedRoute loggedIn={loggedIn}> <div className="page__content">
         <Header userEmail={currentUser?.email} onLogout={handleLogout}/>
         <Main 
         cards={cards}
         handleOpenPopup={handleOpenPopup}
         handleClosePopup={handleClosePopup}
         popup={popup}
         handleCardLike={handleCardLike}
         handleCardDelete={handleCardDelete}
         />
         <Footer />
       </div> </ProtectedRoute>}/>
      <Route path='/signup' element={ loggedIn ? <Navigate to="/" replace/> : <Register onRegister={handleRegister} submitError={submitError} /> }/>
      <Route path='/signin' element={ loggedIn ?  <Navigate to="/" replace/> : <Login onLogin={handleLogin} submitError={submitError} /> }/>
    </Routes>
  </CurrentUserContext.Provider>  
  )
};

export default App
