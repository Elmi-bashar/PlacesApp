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
    // On first load, reads the saved user from localStorage. If it exists, the user stays logged in after a refresh.
    const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => {
        const saved = localStorage.getItem('user');
        return saved ? JSON.parse(saved) : null;
    });
    // showAuth opens the login popup. showAddPlace opens the add-place form. reloadKey refetches the list after a save. pickedPos is the map click.
    const [showAuth, setShowAuth] = useState(false);
    const [showAddPlace, setShowAddPlace] = useState(false);
    const [reloadKey, setReloadKey] = useState(0);
    const [pickedPos, setPickedPos] = useState<LatLng | null>(null);
    // The place being edited. null means the form is for adding, not editing.
    const [editingPlace, setEditingPlace] = useState<Place | null>(null);
    // true = the places list is open. The toggle button flips it so the map can be seen full-size.
    const [showList, setShowList] = useState(true);
    // true = after logging in, open the add-place form (only when login was started from + Add Place).
    const [addAfterLogin, setAddAfterLogin] = useState(false);

    // + Add Place button. If someone is logged in, open the add-place form. If not, open the login popup instead.
    const handleAddPlaceClick = () => {
        setEditingPlace(null);
        if (currentUser) {
            setShowAddPlace(true);
        } else {
            setAddAfterLogin(true);
            setShowAuth(true);
        }
    };

    // Logout. Deletes the saved token and user, clears currentUser, and closes the add-place form.
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setCurrentUser(null);
        setShowAddPlace(false);
        setEditingPlace(null);
    };

    useEffect(() => {
        const getAllPlaces = async () => {
            const data = await fetch(
                import.meta.env.VITE_SERVER_URL + '/api/places',
            );
            const obj: Place[] = await data.json();
            // A newly added place gets the next ID, so sorting high ID first puts it at the top of the list.
            setPlaces([...obj].sort((a, b) => b.ID - a.ID));
        };
        getAllPlaces();
    }, [reloadKey]);
    // reloadKey is increased by AddPlaceForm's onAdded, so this fetch runs again and the new place appears in the list.

    // The logged-in user's own places go first (newest first), then everyone else's (newest first).
    // places is already sorted by ID high to low, and filter keeps that order inside each group.
    const listPlaces = currentUser
        ? [
            ...places.filter((p) => p.UserID === currentUser.ID),
            ...places.filter((p) => p.UserID !== currentUser.ID),
        ]
        : places;
    // The panel shrinks into a small frosted pill when the list is hidden and no add/edit form is open.
    const isCollapsed = !showList && !(currentUser && (showAddPlace || editingPlace));

    return (
        <div className="map-page">
            {/* The extra "collapsed" class switches the panel to the compact pill style in App.css. */}
            <div className={isCollapsed ? 'places-panel collapsed' : 'places-panel'}>
                <div className="panel-header">
                    <h2>Places</h2>
                    <div className="panel-actions">
                        {/* Chevron button: opens and closes the places list. The "open" class highlights it while the list is showing. */}
                        <button
                            type="button"
                            className={showList ? 'chevron-btn open' : 'chevron-btn'}
                            aria-expanded={showList}
                            aria-label={showList ? 'Hide places list' : 'Show places list'}
                            title={showList ? 'Hide list' : 'Show list'}
                            onClick={() => setShowList((open) => !open)}
                        >
                            {/* Chevron drawn in CSS: points down when the list is closed and flips up when it is open (the "open" class). */}
                            <span className="chevron" aria-hidden="true" />
                        </button>
                        {/* + Add Place only shows while the panel is expanded. The collapsed pill keeps just the title and the chevron. */}
                        {!isCollapsed && (
                            <button type="button" className="add-btn" onClick={handleAddPlaceClick}>
                                + Add Place
                            </button>
                        )}
                    </div>
                </div>

                {/* Shows AddPlaceForm only when someone is logged in AND they clicked + Add Place. This is the only-after-login rule. */}
                {currentUser && (showAddPlace || editingPlace) && (
                    <AddPlaceForm
                        // Remount the form when switching between add and edit, so the boxes start with the right values.
                        key={editingPlace ? 'edit-' + editingPlace.ID : 'new'}
                        editingPlace={editingPlace}
                        onAdded={() => {
                            setReloadKey((k) => k + 1);
                            setShowAddPlace(false);
                            setEditingPlace(null);
                            setPickedPos(null);
                        }}
                        picked={pickedPos}
                        userId={currentUser.ID}
                        onCancel={() => {
                            setShowAddPlace(false);
                            setEditingPlace(null);
                        }}
                        onUnauthorized={() => {
                            handleLogout();
                            setShowAuth(true);
                        }}
                    />
                )}

                {/* The list only renders while showList is true, so hiding it shrinks the panel and frees the map. */}
                {showList && (
                    <PlacesList
                        places={listPlaces}
                        selectedPlace={selectedPlace}
                        onSelect={setSelectedPlace}
                        currentUserId={currentUser ? currentUser.ID : null}
                        onEdit={(place) => {
                        // Open the same form in edit mode, filled with this place.
                            setSelectedPlace(place);
                            setEditingPlace(place);
                            setShowAddPlace(false);
                            setPickedPos(null);
                        }}
                    />
                )}
            </div>
            <PlacesMap
                places={places}
                selectedPlace={selectedPlace}
                onSelect={setSelectedPlace}
            >
                {/* MapClickPicker sends the clicked coordinates to pickedPos. The red CircleMarker shows that spot on the map. */}
                {(showAddPlace || editingPlace) && <MapClickPicker onPick={setPickedPos} />}
                {(showAddPlace || editingPlace) && pickedPos && (
                    <CircleMarker
                        center={[pickedPos.lat, pickedPos.lng]}
                        radius={10}
                        pathOptions={{ color: 'red', fillColor: 'red', fillOpacity: 0.6 }}
                    />
                )}
            </PlacesMap>
            {/* Top-right account area: a Login button when logged out, the user's name and Sign out when logged in. */}
            <div className="auth-bar">
                {currentUser ? (
                    <>
                        <span className="user-name">Logged in as <strong>{currentUser.Name}</strong></span>
                        <button type="button" className="signout-btn" onClick={handleLogout}>
                            Sign out
                        </button>
                    </>
                ) : (
                    <button
                        type="button"
                        className="login-btn"
                        onClick={() => {
                            // Plain login from the corner: do not open the add-place form afterwards.
                            setAddAfterLogin(false);
                            setShowAuth(true);
                        }}
                    >
                        Login
                    </button>
                )}
            </div>
            {/* Login/register popup. It opens from the top-right Login button, or when a logged-out user clicks + Add Place. */}
            {showAuth && (
                <div className="modal-backdrop" onClick={() => setShowAuth(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <AuthForm
                            onSuccess={(u) => {
                                setCurrentUser(u);
                                setShowAuth(false);
                                // Open the add-place form only if login was started from + Add Place.
                                setShowAddPlace(addAfterLogin);
                                setAddAfterLogin(false);
                            }}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default App;

