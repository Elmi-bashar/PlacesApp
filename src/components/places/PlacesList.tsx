import type { Place } from '../../types';
import { useEffect, useRef } from 'react';

type PlacesListProps = {
    places: Place[];
    selectedPlace: Place | null;
    onSelect: (place: Place) => void;
};

const PlacesList = ({ places, selectedPlace, onSelect }: PlacesListProps) => {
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
                </li>
            ))}
        </ul>
    );
};

export default PlacesList;