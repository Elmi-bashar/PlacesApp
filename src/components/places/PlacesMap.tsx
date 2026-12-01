import type { ReactNode } from 'react';
import { MapContainer, TileLayer, CircleMarker, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import FocusPlace from './FocusPlace';
import type { Place } from '../../types';

type PlacesMapProps = {
    places: Place[];
    selectedPlace: Place | null;
    onSelect: (place: Place) => void;
    children?: ReactNode;
};

const PlacesMap = ({ places, selectedPlace, onSelect, children }: PlacesMapProps) => {
    return (
        <MapContainer
            style={{ height: '100dvh', width: '100%' }}
            center={[62.59, 29.77]}
            zoom={13}
            minZoom={3}
            maxBounds={[
                [-85, Infinity],
                [85, -Infinity]
            ]}
            maxBoundsViscosity={1}
            zoomControl={false}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <FocusPlace place={selectedPlace} />
            {children}
            {places.map((p) => (
                selectedPlace?.ID === p.ID ? (
                    <Marker
                        key={p.ID}
                        position={[p.Latitude, p.Longitude]}
                    >
                        <Popup>{p.Name}</Popup>
                    </Marker>
                ) : (
                    <CircleMarker
                        key={p.ID}
                        center={[p.Latitude, p.Longitude]}
                        radius={8}
                        pathOptions={{
                            color: 'lightblue',
                            fillColor: 'blue',
                            fillOpacity: 0.7,
                        }}
                        eventHandlers={{
                            click: () => onSelect(p),
                        }}
                    >
                        <Popup>{p.Name}</Popup>
                    </CircleMarker>
                )
            ))}
        </MapContainer>
    );
};

export default PlacesMap;