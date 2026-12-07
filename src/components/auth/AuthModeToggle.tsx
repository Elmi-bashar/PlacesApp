// AuthModeToggle: the link-style button that switches AuthForm between Login and Register.
type AuthModeToggleProps = {
    isRegister: boolean;
    onToggle: () => void;
};

const AuthModeToggle = ({ isRegister, onToggle }: AuthModeToggleProps) => {
    return (
        <button type="button" onClick={onToggle}>
            {isRegister
                ? 'Already have an account? Login'
                : 'Need an account? Register'}
        </button>
    );
};

export default AuthModeToggle;
