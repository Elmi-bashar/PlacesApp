// savePlace: sends the add (POST) or edit (PUT) request for a place, with the login token.
import type { Place } from '../../types';

export type PlaceBody = {
    Name: string;
    Latitude: number;
    Longitude: number;
    UserID: number;
};

export const savePlace = (editingPlace: Place | null, body: PlaceBody) => {
    // Reads the token AuthForm saved at login. The server rejects the request if this is missing.
    const token = localStorage.getItem('token');

    // Edit sends PUT to /api/places/:id. Add sends POST to /api/places.
    const url = editingPlace
        ? import.meta.env.VITE_SERVER_URL + '/api/places/' + editingPlace.ID
        : import.meta.env.VITE_SERVER_URL + '/api/places';

    return fetch(url, {
        method: editingPlace ? 'PUT' : 'POST',
        headers: {
            'Content-Type': 'application/json',
            // Sends the token to the server. This is what makes adding a place possible only after login.
            Authorization: 'Bearer ' + token,
        },
        body: JSON.stringify(body),
    });
};
