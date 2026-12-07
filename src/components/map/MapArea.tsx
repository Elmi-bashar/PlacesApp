// MapArea: the map with all places, plus the click picker and red marker used while adding or editing a place.
import { CircleMarker } from 'react-leaflet';
import PlacesMap from '../places/PlacesMap';
import MapClickPicker, { type LatLng } from './MapClickPicker';
import type { Place } from '../../types';

type MapAreaProps = {
    places: Place[];
    selectedPlace: Place | null;
    onSelect: (place: Place) => void;
    // true while the add/edit form is open, so map clicks pick coordinates.
    isPicking: boolean;
    pickedPos: LatLng | null;
    onPick: (pos: LatLng) => void;
};

const MapArea = ({ places, selectedPlace, onSelect, isPicking, pickedPos, onPick }: MapAreaProps) => {
    return (
        <PlacesMap places={places} selectedPlace={selectedPlace} onSelect={onSelect}>
            {/* MapClickPicker sends the clicked coordinates up to App. The red CircleMarker shows that spot on the map. */}
            {isPicking && <MapClickPicker onPick={onPick} />}
            {isPicking && pickedPos && (
                <CircleMarker
                    center={[pickedPos.lat, pickedPos.lng]}
                    radius={10}
                    pathOptions={{ color: 'red', fillColor: 'red', fillOpacity: 0.6 }}
                />
            )}
        </PlacesMap>
    );
};

export default MapArea;
