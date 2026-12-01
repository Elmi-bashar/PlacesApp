// AddPlaceForm: renders a form to add a new place; props: onAdded, onCancel, onUnauthorized, picked (map-clicked lat/lng or null), userId.
import { useState, type SubmitEvent } from 'react';

type AddPlaceFormProps = {
    onAdded: () => void;
    onCancel: () => void;
    onUnauthorized: () => void;
    picked: { lat: number; lng: number } | null;
    userId: number;
};

const AddPlaceForm = ({ onAdded, onCancel, onUnauthorized, picked, userId }: AddPlaceFormProps) => {
    const [name, setName] = useState('');
    const [latitude, setLatitude] = useState(picked ? picked.lat.toFixed(6) : '');
    const [longitude, setLongitude] = useState(picked ? picked.lng.toFixed(6) : '');
    const [message, setMessage] = useState('');
    const [prevPicked, setPrevPicked] = useState(picked);

    // When a new spot is clicked on the map, fill in its coordinates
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

        const token = localStorage.getItem('token');

        try {
            const response = await fetch(
                import.meta.env.VITE_SERVER_URL + '/api/places',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: 'Bearer ' + token,
                    },
                    body: JSON.stringify({
                        Name: name.trim(),
                        Latitude: lat,
                        Longitude: lng,
                        UserID: userId,
                    }),
                },
            );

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
            onAdded();
        } catch {
            setMessage('Could not reach the server.');
        }
    };

    return (
        <form className="add-place-form" onSubmit={handleSubmit}>
            <h3>New place</h3>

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

            <button type="submit" className="add-btn">Save place</button>
            <button type="button" className="link-btn" onClick={onCancel}>
                Cancel
            </button>
        </form>
    );
};

export default AddPlaceForm;