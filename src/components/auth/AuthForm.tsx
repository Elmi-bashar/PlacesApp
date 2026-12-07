// AuthForm: renders the login/register form; props: onSuccess (called with the logged-in AuthUser).
import { useState, type SubmitEvent } from 'react';
import AuthFields from './AuthFields';
import AuthModeToggle from './AuthModeToggle';
import { sendAuthRequest } from './authRequest';

export type AuthUser = {
    ID: number;
    Name: string;
    Token: string;
};

type AuthFormProps = {
    onSuccess: (user: AuthUser) => void;
};

const AuthForm = ({ onSuccess }: AuthFormProps) => {
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [isRegister, setIsRegister] = useState(false);
    const [message, setMessage] = useState('');

    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setMessage('');

        try {
            // Sends the request to /api/users (register) or /api/login (login). The fetch itself lives in authRequest.ts.
            const response = await sendAuthRequest(isRegister, name, password);

            if (!response.ok) {
                if (response.status === 401) {
                    setMessage('Wrong username or password.');
                } else if (response.status === 409) {
                    setMessage('That username is already taken.');
                } else {
                    setMessage('Please fill in both username and password.');
                }
                return;
            }

            const data = await response.json();

            if (data.Token) {
                // Saves the token. AddPlaceForm reads this later and sends it so the server knows the user is logged in.
                localStorage.setItem('token', data.Token);
                // Saves the user (ID, Name, Token) so App can restore the login after a page refresh.
                localStorage.setItem('user', JSON.stringify(data));
                // Tells App this user is logged in. App then sets currentUser and can open the Add Place form.
                onSuccess(data);
            } else {
                // If /api/users creates the account without returning a token
                setMessage('Account created! Now log in.');
                setIsRegister(false);
                setPassword('');
            }
        } catch {
            setMessage('Could not reach the server.');
        }
    };

    return (
        <form className="auth-form" onSubmit={handleSubmit}>
            <h2>{isRegister ? 'Register' : 'Login'}</h2>

            {message && <p className="auth-message">{message}</p>}

            {/* Username and password inputs. The values stay here in AuthForm; AuthFields only shows them. */}
            <AuthFields
                name={name}
                password={password}
                onNameChange={setName}
                onPasswordChange={setPassword}
            />

            <button type="submit">{isRegister ? 'Register' : 'Login'}</button>

            <AuthModeToggle
                isRegister={isRegister}
                onToggle={() => {
                    setIsRegister(!isRegister);
                    setMessage('');
                }}
            />
        </form>
    );
};

export default AuthForm;
