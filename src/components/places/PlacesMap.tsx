import type { ReactNode } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { divIcon } from 'leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import 'react-leaflet-cluster/dist/assets/MarkerCluster.css';
import 'react-leaflet-cluster/dist/assets/MarkerCluster.Default.css';
import 'leaflet/dist/leaflet.css';
import FocusPlace from './FocusPlace';
import type { Place } from '../../types';

const blueDotIcon = divIcon({
    className: 'place-dot',
    iconSize: [16, 16],
    iconAnchor: [8, 8],
});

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
            <MarkerClusterGroup
                chunkedLoading
                maxClusterRadius={50}
                disableClusteringAtZoom={15}
                showCoverageOnHover={false}
                spiderfyOnMaxZoom={false}
                zoomToBoundsOnClick={true}
            >
                {places.map((p) => (
                    <Marker
                        key={p.ID}
                        position={[p.Latitude, p.Longitude]}
                        icon={blueDotIcon}
                        eventHandlers={{
                            click: () => onSelect(p),
                        }}
                    >
                        <Popup>{p.Name}</Popup>
                    </Marker>
                ))}
            </MarkerClusterGroup>

            {selectedPlace && (
                <Marker
                    position={[
                        selectedPlace.Latitude,
                        selectedPlace.Longitude,
                    ]}
                    zIndexOffset={1000}
                >
                    <Popup>{selectedPlace.Name}</Popup>
                </Marker>
            )}
        </MapContainer>
    );
};

export default PlacesMap;