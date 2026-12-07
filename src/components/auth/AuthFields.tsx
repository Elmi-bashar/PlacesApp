// AuthFields: the username and password inputs. Login and register use the same two fields.
type AuthFieldsProps = {
    name: string;
    password: string;
    onNameChange: (value: string) => void;
    onPasswordChange: (value: string) => void;
};

const AuthFields = ({ name, password, onNameChange, onPasswordChange }: AuthFieldsProps) => {
    return (
        <>
            <input
                type="text"
                placeholder="Username"
                value={name}
                onChange={(e) => onNameChange(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => onPasswordChange(e.target.value)}
            />
        </>
    );
};

export default AuthFields;
