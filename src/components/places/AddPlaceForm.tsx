// AddPlaceForm: renders a form to add a new place; props: onAdded, onCancel, onUnauthorized, picked (map-clicked lat/lng or null), userId.
import { useState, type SubmitEvent } from 'react';
import type { Place } from '../../types';

type AddPlaceFormProps = {
    onAdded: () => void;
    onCancel: () => void;
    onUnauthorized: () => void;
    picked: { lat: number; lng: number } | null;
    userId: number;
    // When this is set, the form edits that place (PUT). When it is null, the form adds a new place (POST).
    editingPlace: Place | null;
};

const AddPlaceForm = ({ onAdded, onCancel, onUnauthorized, picked, userId, editingPlace }: AddPlaceFormProps) => {
    // If we are editing, start with that place's current name and coordinates.
    const [name, setName] = useState(editingPlace ? editingPlace.Name : '');
    const [latitude, setLatitude] = useState(
        picked
            ? picked.lat.toFixed(6)
            : editingPlace
                ? editingPlace.Latitude.toFixed(6)
                : '',
    );
    const [longitude, setLongitude] = useState(
        picked
            ? picked.lng.toFixed(6)
            : editingPlace
                ? editingPlace.Longitude.toFixed(6)
                : '',
    );
    const [message, setMessage] = useState('');
    const [prevPicked, setPrevPicked] = useState(picked);

    // When the user clicks a new spot on the map, App passes new coordinates in picked. This copies them into the latitude and longitude boxes.
    if (picked !== prevPicked) {
        setPrevPicked(picked);
        if (picked) {
            setLatitude(picked.lat.toFixed(6));
            setLongitude(picked.lng.toFixed(6));
        }
    }

    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setMessage('');

        const lat = Number(latitude);
        const lng = Number(longitude);

        if (!name.trim() || latitude === '' || longitude === '' || isNaN(lat) || isNaN(lng)) {
            setMessage('Please fill in a name and valid coordinates.');
            return;
        }

        // Reads the token AuthForm saved at login. The server rejects the add-place request if this is missing.
        const token = localStorage.getItem('token');

        try {
            // Edit sends PUT to /api/places/:id. Add sends POST to /api/places.
            const url = editingPlace
                ? import.meta.env.VITE_SERVER_URL + '/api/places/' + editingPlace.ID
                : import.meta.env.VITE_SERVER_URL + '/api/places';

            const response = await fetch(url, {
                method: editingPlace ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    // Sends the token to the server. This is what makes adding a place possible only after login.
                    Authorization: 'Bearer ' + token,
                },
                body: JSON.stringify({
                    Name: name.trim(),
                    Latitude: lat,
                    Longitude: lng,
                    // The logged-in user's ID. The server checks it matches the user inside the token, otherwise it returns 403.
                    UserID: userId,
                }),
            },
            );

            // 401 means the token is missing or invalid. 403 means the token belongs to a different user. App logs the user out.
            if (response.status === 401 || response.status === 403) {
                onUnauthorized();
                return;
            }

            if (!response.ok) {
                setMessage('Could not save the place.');
                return;
            }

            setName('');
            setLatitude('');
            setLongitude('');
            // Tells App the place was saved, so App reloads the places list and closes this form.
            onAdded();
        } catch {
            setMessage('Could not reach the server.');
        }
    };

    return (
        <form className="add-place-form" onSubmit={handleSubmit}>
            <h3>{editingPlace ? 'Edit place' : 'New place'}</h3>

            {message && <p className="auth-message">{message}</p>}

            <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <input
                type="number"
                step="any"
                placeholder="Latitude (or click the map)"
                value={latitude}
                onChange={(e) => setLatitude(e.target.value)}
            />
            <input
                type="number"
                step="any"
                placeholder="Longitude (or click the map)"
                value={longitude}
                onChange={(e) => setLongitude(e.target.value)}
            />

            <button type="submit" className="add-btn">{editingPlace ? 'Save changes' : 'Save place'}</button>
            <button type="button" className="link-btn" onClick={onCancel}>
                Cancel
            </button>
        </form>
    );
};

export default AddPlaceForm;