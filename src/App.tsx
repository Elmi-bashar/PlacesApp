import { useState, useEffect } from 'react';
import './App.css';
import type { AuthUser } from './components/auth/AuthForm';
import AuthBar from './components/auth/AuthBar';
import AuthModal from './components/auth/AuthModal';
import MapArea from './components/map/MapArea';
import type { LatLng } from './components/map/MapClickPicker';
import PlacesPanel from './components/places/PlacesPanel';
import { deletePlace } from './components/places/deletePlace';
import type { Place } from './types';

// App keeps all the shared state and passes data and callbacks down to the smaller components.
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
    // true = the places list is open. The chevron button flips it so the map can be seen full-size.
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

    // Top-right Login button. Plain login: do not open the add-place form afterwards.
    const handleLoginClick = () => {
        setAddAfterLogin(false);
        setShowAuth(true);
    };

    // Logout. Deletes the saved token and user, clears currentUser, and closes the add-place form.
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setCurrentUser(null);
        setShowAddPlace(false);
        setEditingPlace(null);
    };

    // Login or register worked. Open the add-place form only if login was started from + Add Place.
    const handleAuthSuccess = (user: AuthUser) => {
        setCurrentUser(user);
        setShowAuth(false);
        setShowAddPlace(addAfterLogin);
        setAddAfterLogin(false);
    };

    // A place was saved: reload the list and close the form.
    const handleSaved = () => {
        setReloadKey((k) => k + 1);
        setShowAddPlace(false);
        setEditingPlace(null);
        setPickedPos(null);
    };

    const handleCancelForm = () => {
        setShowAddPlace(false);
        setEditingPlace(null);
    };

    // The server said the token is missing or wrong: log out and show the login popup.
    const handleUnauthorized = () => {
        handleLogout();
        setShowAuth(true);
    };

    // Edit button in the list: open the same form in edit mode, filled with this place.
    const handleEdit = (place: Place) => {
        setSelectedPlace(place);
        setEditingPlace(place);
        setShowAddPlace(false);
        setPickedPos(null);
    };

    // Delete button in the list: ask first, delete on the server, then reload so the place leaves the list and the map.
    const handleDelete = async (place: Place) => {
        if (!window.confirm(`Delete "${place.Name}"? This can't be undone.`)) return;

        const res = await deletePlace(place.ID);
        // Token missing or expired: log out and show the login popup.
        if (res.status === 401) {
            handleUnauthorized();
            return;
        }
        if (!res.ok) {
            alert('Could not delete the place. Please try again.');
            return;
        }

        // Clear the selection or the open edit form if they were showing the deleted place.
        if (selectedPlace?.ID === place.ID) setSelectedPlace(null);
        if (editingPlace?.ID === place.ID) setEditingPlace(null);
        setReloadKey((k) => k + 1);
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
    // reloadKey is increased by handleSaved, so this fetch runs again and the new place appears in the list.

    // The logged-in user's own places go first (newest first), then everyone else's (newest first).
    // places is already sorted by ID high to low, and filter keeps that order inside each group.
    const listPlaces = currentUser
        ? [
            ...places.filter((p) => p.UserID === currentUser.ID),
            ...places.filter((p) => p.UserID !== currentUser.ID),
        ]
        : places;
    // true while adding or editing, so the form shows and map clicks pick coordinates.
    const isFormOpen = showAddPlace || editingPlace !== null;
    // The panel shrinks into a small frosted pill when the list is hidden and no add/edit form is open.
    const isCollapsed = !showList && !(currentUser && isFormOpen);

    return (
        <div className="map-page">
            {/* Left panel: header with chevron and + Add Place, the add/edit form, and the places list. */}
            <PlacesPanel
                places={listPlaces}
                selectedPlace={selectedPlace}
                onSelect={setSelectedPlace}
                currentUser={currentUser}
                showList={showList}
                isCollapsed={isCollapsed}
                isFormOpen={isFormOpen}
                editingPlace={editingPlace}
                pickedPos={pickedPos}
                onToggleList={() => setShowList((open) => !open)}
                onAddClick={handleAddPlaceClick}
                onSaved={handleSaved}
                onCancelForm={handleCancelForm}
                onUnauthorized={handleUnauthorized}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />
            {/* The map gets all places and the same selectedPlace, so clicking in the list or on the map selects in both. */}
            <MapArea
                places={places}
                selectedPlace={selectedPlace}
                onSelect={setSelectedPlace}
                isPicking={isFormOpen}
                pickedPos={pickedPos}
                onPick={setPickedPos}
            />
            {/* Top-right Login, or "Logged in as" with Sign out. */}
            <AuthBar currentUser={currentUser} onLogin={handleLoginClick} onLogout={handleLogout} />
            {/* Login/register popup. It opens from the top-right Login button, or when a logged-out user clicks + Add Place. */}
            {showAuth && <AuthModal onClose={() => setShowAuth(false)} onSuccess={handleAuthSuccess} />}
        </div>
    );
};

export default App;
