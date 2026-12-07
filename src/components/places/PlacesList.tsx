import type { Place } from '../../types';
import { useEffect, useRef } from 'react';

type PlacesListProps = {
    places: Place[];
    selectedPlace: Place | null;
    onSelect: (place: Place) => void;
    // ID of the logged-in user. Used to show Edit only on that user's own places.
    currentUserId: number | null;
    onEdit: (place: Place) => void;
};

const PlacesList = ({ places, selectedPlace, onSelect, currentUserId, onEdit }: PlacesListProps) => {
    const selectedItemRef = useRef<HTMLLIElement>(null);

    useEffect(() => {
        selectedItemRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
        });
    }, [selectedPlace]);

    return (
        <ul>
            {places.map((p) => (
                <li
                    key={p.ID}
                    className="place-row"
                    ref={selectedPlace?.ID === p.ID ? selectedItemRef : null}
                >
                    <button
                        type="button"
                        onClick={() => onSelect(p)}
                        style={{
                            backgroundColor:
                                selectedPlace?.ID === p.ID ? 'orange' : 'white',
                            cursor: 'pointer',
                        }}
                    >
                        {p.Name} ({p.Latitude.toFixed(4)},{' '}
                        {p.Longitude.toFixed(4)})
                    </button>
                    {/* Only the owner sees Edit. Clicking it opens the form filled with this place. */}
                    {currentUserId === p.UserID && (
                        <button
                            type="button"
                            className="link-btn edit-btn"
                            onClick={() => onEdit(p)}
                        >
                            Edit
                        </button>
                    )}
                </li>
            ))}
        </ul>
    );
};

export default PlacesList;