// deletePlace: sends the DELETE request for a place, with the login token.
// The server only lets the owner delete: 401 = not logged in, 403 = not your place, 404 = already gone.
export const deletePlace = (id: number) => {
    const token = localStorage.getItem('token');

    return fetch(import.meta.env.VITE_SERVER_URL + '/api/places/' + id, {
        method: 'DELETE',
        headers: {
            Authorization: 'Bearer ' + token,
        },
    });
};