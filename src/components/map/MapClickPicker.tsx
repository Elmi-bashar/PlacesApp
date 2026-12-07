// MapClickPicker: listens for clicks on the map and reports the clicked coordinates. Must be rendered inside the map.
import { useMapEvents } from 'react-leaflet';

export type LatLng = { lat: number; lng: number };

type MapClickPickerProps = {
    onPick: (pos: LatLng) => void;
};

const MapClickPicker = ({ onPick }: MapClickPickerProps) => {
    // useMapEvents only works inside MapContainer, which is why this is its own small component.
    useMapEvents({
        click: (e) => onPick({ lat: e.latlng.lat, lng: e.latlng.lng }),
    });
    return null;
};

export default MapClickPicker;
