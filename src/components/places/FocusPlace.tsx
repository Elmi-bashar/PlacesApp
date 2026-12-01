import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import type { Place } from '../../types';

const FocusPlace = ({ place }: { place: Place | null }) => {
    const map = useMap();

    useEffect(() => {
        if (place) {
            map.flyTo([place.Latitude, place.Longitude], 15);
        }
    }, [place, map]);

    return null;
};

export default FocusPlace;
