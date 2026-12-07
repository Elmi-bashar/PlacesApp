// AuthBar: the top-right pills. Shows Login when logged out, or "Logged in as" with Sign out when logged in.
import type { AuthUser } from './AuthForm';

type AuthBarProps = {
    currentUser: AuthUser | null;
    onLogin: () => void;
    onLogout: () => void;
};

const AuthBar = ({ currentUser, onLogin, onLogout }: AuthBarProps) => {
    return (
        <div className="auth-bar">
            {currentUser ? (
                <>
                    <span className="user-name">Logged in as <strong>{currentUser.Name}</strong></span>
                    <button type="button" className="signout-btn" onClick={onLogout}>
                        Sign out
                    </button>
                </>
            ) : (
                <button type="button" className="login-btn" onClick={onLogin}>
                    Login
                </button>
            )}
        </div>
    );
};

export default AuthBar;
