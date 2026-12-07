// PlaceFields: the name, latitude and longitude inputs. Used by AddPlaceForm for both adding and editing.
type PlaceFieldsProps = {
    name: string;
    latitude: string;
    longitude: string;
    onNameChange: (value: string) => void;
    onLatitudeChange: (value: string) => void;
    onLongitudeChange: (value: string) => void;
};

const PlaceFields = ({
    name,
    latitude,
    longitude,
    onNameChange,
    onLatitudeChange,
    onLongitudeChange,
}: PlaceFieldsProps) => {
    return (
        <>
            <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => onNameChange(e.target.value)}
            />
            <input
                type="number"
                step="any"
                placeholder="Latitude (or click the map)"
                value={latitude}
                onChange={(e) => onLatitudeChange(e.target.value)}
            />
            <input
                type="number"
                step="any"
                placeholder="Longitude (or click the map)"
                value={longitude}
                onChange={(e) => onLongitudeChange(e.target.value)}
            />
        </>
    );
};

export default PlaceFields;
