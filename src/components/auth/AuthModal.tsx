// AuthModal: the dark popup around AuthForm. Clicking the dark background closes it.
import AuthForm, { type AuthUser } from './AuthForm';

type AuthModalProps = {
    onClose: () => void;
    onSuccess: (user: AuthUser) => void;
};

const AuthModal = ({ onClose, onSuccess }: AuthModalProps) => {
    return (
        <div className="modal-backdrop" onClick={onClose}>
            {/* stopPropagation keeps clicks inside the box from reaching the background and closing the popup. */}
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <AuthForm onSuccess={onSuccess} />
            </div>
        </div>
    );
};

export default AuthModal;
