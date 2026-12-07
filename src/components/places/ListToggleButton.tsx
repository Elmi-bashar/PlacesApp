// ListToggleButton: the round chevron button that opens and closes the places list.
type ListToggleButtonProps = {
    showList: boolean;
    onToggle: () => void;
};

const ListToggleButton = ({ showList, onToggle }: ListToggleButtonProps) => {
    return (
        <button
            type="button"
            // The "open" class highlights the button and flips the chevron while the list is showing.
            className={showList ? 'chevron-btn open' : 'chevron-btn'}
            aria-expanded={showList}
            aria-label={showList ? 'Hide places list' : 'Show places list'}
            title={showList ? 'Hide list' : 'Show list'}
            onClick={onToggle}
        >
            {/* Chevron drawn in CSS: points down when the list is closed and flips up when it is open. */}
            <span className="chevron" aria-hidden="true" />
        </button>
    );
};

export default ListToggleButton;
