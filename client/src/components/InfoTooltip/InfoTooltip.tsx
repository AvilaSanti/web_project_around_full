import Popup from '../Main/Popup/Popup';
import successIcon  from '../../images/success-icon.svg';
import errorIcon from '../../images/error-icon.svg';

interface InfoTooltipProps {
  isOpen: boolean;
  isSuccess: boolean;
  onClose: () => void;
}

export default function InfoTooltip({isOpen, isSuccess, onClose}: InfoTooltipProps) {
    return ( 
    <Popup id="infotooltip-popup" isOpen={isOpen} onClose={onClose}>
      <img className="infotooltip__icon" src={isSuccess ? successIcon : errorIcon} alt="status" />
      <p className='infotooltip__text'>{isSuccess ? '¡Correcto! Ya estás registrado.' : 'Uy, algo salió mal. Por favor, inténtalo de nuevo.'}</p>
    </Popup>
    )
};