import type { Place } from '../../types';

type PlacesListProps = {
    places: Place[];
    selectedPlace: Place | null;
    onSelect: (place: Place) => void;
};

const PlacesList = ({ places, selectedPlace, onSelect }: PlacesListProps) => {
    return (
        <ul>
            {places.map((p) => (
                <li key={p.ID}>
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