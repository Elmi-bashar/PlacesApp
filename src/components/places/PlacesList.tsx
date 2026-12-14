import type { Place } from '../../types';
import { useEffect, useRef } from 'react';
import { EditIcon, PinIcon, TrashIcon } from './ActionIcons';

type PlacesListProps = {
    places: Place[];
    selectedPlace: Place | null;
    onSelect: (place: Place) => void;
    // ID of the logged-in user. Used to show Edit and Delete only on that user's own places.
    currentUserId: number | null;
    onEdit: (place: Place) => void;
    onDelete: (place: Place) => void;
};

const PlacesList = ({ places, selectedPlace, onSelect, currentUserId, onEdit, onDelete }: PlacesListProps) => {
    const selectedItemRef = useRef<HTMLLIElement>(null);

    useEffect(() => {
        selectedItemRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
        });
    }, [selectedPlace]);

    return (
        <ul>
            {places.map((p) => {
                const isSelected = selectedPlace?.ID === p.ID;
                return (
                    <li
                        key={p.ID}
                        className="place-row"
                        ref={isSelected ? selectedItemRef : null}
                    >
                        {/* The place button. Selected = orange plus a thick left border and bold text, so it is visible without colour too. */}
                        <button
                            type="button"
                            className={isSelected ? 'place-btn selected' : 'place-btn'}
                            onClick={() => onSelect(p)}
                            aria-current={isSelected ? 'true' : undefined}
                        >
                            <span className="place-icon"><PinIcon /></span>
                            <span className="place-text">
                                <span className="place-name">{p.Name}</span>
                                <span className="place-coords">
                                    {p.Latitude.toFixed(4)}, {p.Longitude.toFixed(4)}
                                </span>
                            </span>
                        </button>
                        {/* Only the owner sees Edit and Delete. Icon-only, on the same row as the place. They differ by icon and style (outlined vs filled), not only colour; aria-label names the action for screen readers. */}
                        {currentUserId === p.UserID && (
                            <div className="place-actions">
                                <button
                                    type="button"
                                    className="action-btn icon-btn edit-btn"
                                    onClick={() => onEdit(p)}
                                    aria-label={'Edit ' + p.Name}
                                    title="Edit this place"
                                >
                                    <EditIcon />
                                </button>
                                <button
                                    type="button"
                                    className="action-btn icon-btn delete-btn"
                                    onClick={() => onDelete(p)}
                                    aria-label={'Delete ' + p.Name}
                                    title="Delete this place"
                                >
                                    <TrashIcon />
                                </button>
                            </div>
                        )}
                    </li>
                );
            })}
        </ul>
    );
};

export default PlacesList;