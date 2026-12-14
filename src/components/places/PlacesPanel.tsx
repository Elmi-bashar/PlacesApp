// PlacesPanel: the panel on the left. Holds the header, the add/edit form and the places list.
import AddPlaceForm from './AddPlaceForm';
import PanelHeader from './PanelHeader';
import PlacesList from './PlacesList';
import type { AuthUser } from '../auth/AuthForm';
import type { LatLng } from '../map/MapClickPicker';
import type { Place } from '../../types';

type PlacesPanelProps = {
    // The places in list order (the logged-in user's own places first).
    places: Place[];
    selectedPlace: Place | null;
    onSelect: (place: Place) => void;
    currentUser: AuthUser | null;
    showList: boolean;
    isCollapsed: boolean;
    // true while adding or editing a place.
    isFormOpen: boolean;
    editingPlace: Place | null;
    pickedPos: LatLng | null;
    onToggleList: () => void;
    onAddClick: () => void;
    onSaved: () => void;
    onCancelForm: () => void;
    onUnauthorized: () => void;
    onEdit: (place: Place) => void;
    onDelete: (place: Place) => void;
};

const PlacesPanel = ({
    places,
    selectedPlace,
    onSelect,
    currentUser,
    showList,
    isCollapsed,
    isFormOpen,
    editingPlace,
    pickedPos,
    onToggleList,
    onAddClick,
    onSaved,
    onCancelForm,
    onUnauthorized,
    onEdit,
    onDelete,
}: PlacesPanelProps) => {
    // The extra "collapsed" class switches the panel to the compact pill style in App.css.
    const panelClass = isCollapsed ? 'places-panel collapsed' : 'places-panel';

    return (
        <div className={panelClass}>
            <PanelHeader
                showList={showList}
                isCollapsed={isCollapsed}
                onToggleList={onToggleList}
                onAddClick={onAddClick}
            />

            {/* Shows AddPlaceForm only when someone is logged in AND they clicked + Add Place or Edit. This is the only-after-login rule. */}
            {currentUser && isFormOpen && (
                <AddPlaceForm
                    // Remount the form when switching between add and edit, so the boxes start with the right values.
                    key={editingPlace ? 'edit-' + editingPlace.ID : 'new'}
                    editingPlace={editingPlace}
                    onAdded={onSaved}
                    picked={pickedPos}
                    userId={currentUser.ID}
                    onCancel={onCancelForm}
                    onUnauthorized={onUnauthorized}
                />
            )}

            {/* The list only renders while showList is true, so hiding it shrinks the panel and frees the map. */}
            {showList && (
                <PlacesList
                    places={places}
                    selectedPlace={selectedPlace}
                    onSelect={onSelect}
                    currentUserId={currentUser ? currentUser.ID : null}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            )}
        </div>
    );
};

export default PlacesPanel;
