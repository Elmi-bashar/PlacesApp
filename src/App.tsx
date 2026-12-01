import { useState, useEffect } from 'react';
import { CircleMarker, useMapEvents } from 'react-leaflet';
import './App.css';
import AuthForm, { type AuthUser } from './components/auth/AuthForm';
import AddPlaceForm from './components/places/AddPlaceForm';
import PlacesList from './components/places/PlacesList';
import PlacesMap from './components/places/PlacesMap';
import type { Place } from './types';

type LatLng = { lat: number; lng: number };

// Listens for clicks on the map and reports the clicked coordinates
const MapClickPicker = ({ onPick }: { onPick: (pos: LatLng) => void }) => {
    useMapEvents({
        click: (e) => onPick({ lat: e.latlng.lat, lng: e.latlng.lng }),
    });
    return null;
};

const App = () => {
    const [places, setPlaces] = useState<Place[]>([]);
    const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
    const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => {
        const saved = localStorage.getItem('user');
        return saved ? JSON.parse(saved) : null;
    });
    const [showAuth, setShowAuth] = useState(false);
    const [showAddPlace, setShowAddPlace] = useState(false);
    const [reloadKey, setReloadKey] = useState(0);
    const [pickedPos, setPickedPos] = useState<LatLng | null>(null);

    const handleAddPlaceClick = () => {
        if (currentUser) {
            setShowAddPlace(true);
        } else {
            setShowAuth(true);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setCurrentUser(null);
        setShowAddPlace(false);
    };

    useEffect(() => {
        const getAllPlaces = async () => {
            const data = await fetch(
                import.meta.env.VITE_SERVER_URL + '/api/places',
            );
            const obj = await data.json();
            setPlaces(obj);
        };
        getAllPlaces();
    }, [reloadKey]);

    return (
        <div className="map-page">
            <div className="places-panel">
                <div className="panel-header">
                    <h2>Places</h2>
                    <button type="button" className="add-btn" onClick={handleAddPlaceClick}>
                        + Add Place
                    </button>
                </div>

                {currentUser && (
                    <p className="user-badge">
                        Logged in as {currentUser.Name}{' '}
                        <button type="button" className="link-btn" onClick={handleLogout}>
                            Logout
                        </button>
                    </p>
                )}

                {currentUser && showAddPlace && (
                    <AddPlaceForm
                        onAdded={() => {
                            setReloadKey((k) => k + 1);
                            setShowAddPlace(false);
                            setPickedPos(null);
                        }}
                        picked={pickedPos}
                        userId={currentUser.ID}
                        onCancel={() => setShowAddPlace(false)}
                        onUnauthorized={() => {
                            handleLogout();
                            setShowAuth(true);
                        }}
                    />
                )}

                <PlacesList
                    places={places}
                    selectedPlace={selectedPlace}
                    onSelect={setSelectedPlace}
                />
            </div>
            <PlacesMap
                places={places}
                selectedPlace={selectedPlace}
                onSelect={setSelectedPlace}
            >
                {showAddPlace && <MapClickPicker onPick={setPickedPos} />}
                {showAddPlace && pickedPos && (
                    <CircleMarker
                        center={[pickedPos.lat, pickedPos.lng]}
                        radius={10}
                        pathOptions={{ color: 'red', fillColor: 'red', fillOpacity: 0.6 }}
                    />
                )}
            </PlacesMap>

            {showAuth && (
                <div className="modal-backdrop" onClick={() => setShowAuth(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <AuthForm
                            onSuccess={(u) => {
                                setCurrentUser(u);
                                setShowAuth(false);
                                setShowAddPlace(true);
                            }}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default App;

