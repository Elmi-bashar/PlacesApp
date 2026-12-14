// AddPlaceForm: renders a form to add a new place or edit one; props: onAdded, onCancel, onUnauthorized, picked (map-clicked lat/lng or null), userId, editingPlace.
import { useState, type SubmitEvent } from 'react';
import PlaceFields from './PlaceFields';
import { CheckIcon, CloseIcon } from './ActionIcons';
import { savePlace } from './savePlace';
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

        try {
            // savePlace.ts sends PUT (edit) or POST (add) with the login token.
            const response = await savePlace(editingPlace, {
                Name: name.trim(),
                Latitude: lat,
                Longitude: lng,
                // The logged-in user's ID. The server checks it matches the user inside the token, otherwise it returns 403.
                UserID: userId,
            });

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
            {/* Form header: title on the left, X (cancel) on the right. */}
            <div className="form-header">
                <h3>{editingPlace ? 'Edit place' : 'New place'}</h3>
                <button
                    type="button"
                    className="close-btn"
                    onClick={onCancel}
                    aria-label="Cancel"
                    title="Cancel"
                >
                    <CloseIcon />
                </button>
            </div>

            {message && <p className="auth-message">{message}</p>}

            {/* The three inputs. The values stay here in AddPlaceForm; PlaceFields only shows them. */}
            <PlaceFields
                name={name}
                latitude={latitude}
                longitude={longitude}
                onNameChange={setName}
                onLatitudeChange={setLatitude}
                onLongitudeChange={setLongitude}
            />

            <button type="submit" className="action-btn primary-btn save-btn">
                <CheckIcon />
                <span>{editingPlace ? 'Save changes' : 'Save place'}</span>
            </button>
        </form>
    );
};

export default AddPlaceForm;
