import { useState, type SubmitEvent } from 'react';

type AddPlaceFormProps = {
    onAdded: () => void;
    onCancel: () => void;
    onUnauthorized: () => void;
};

const AddPlaceForm = ({ onAdded, onCancel, onUnauthorized }: AddPlaceFormProps) => {
    const [name, setName] = useState('');
    const [latitude, setLatitude] = useState('');
    const [longitude, setLongitude] = useState('');
    const [message, setMessage] = useState('');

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
                placeholder="Latitude (e.g. 62.60)"
                value={latitude}
                onChange={(e) => setLatitude(e.target.value)}
            />
            <input
                type="number"
                step="any"
                placeholder="Longitude (e.g. 29.76)"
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