// authRequest: sends the login or register request to the server. AuthForm decides what to show from the response.

// Chooses the server route. Register sends the name and password to /api/users to create an account. Login sends them to /api/login, which returns a token.
export const sendAuthRequest = (isRegister: boolean, name: string, password: string) => {
    const endpoint = isRegister ? '/api/users' : '/api/login';

    return fetch(import.meta.env.VITE_SERVER_URL + endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, password }),
    });
};
