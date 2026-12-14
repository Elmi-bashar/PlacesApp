// PanelHeader: the "Places" title with the chevron toggle and the + Add Place button.
import ListToggleButton from './ListToggleButton';
import { PlusIcon } from './ActionIcons';

type PanelHeaderProps = {
    showList: boolean;
    isCollapsed: boolean;
    onToggleList: () => void;
    onAddClick: () => void;
};

const PanelHeader = ({ showList, isCollapsed, onToggleList, onAddClick }: PanelHeaderProps) => {
    return (
        <div className="panel-header">
            <h2>Places</h2>
            <div className="panel-actions">
                <ListToggleButton showList={showList} onToggle={onToggleList} />
                {/* + Add Place only shows while the panel is expanded. The collapsed pill keeps just the title and the chevron. */}
                {!isCollapsed && (
                    <button type="button" className="action-btn primary-btn" onClick={onAddClick}>
                        <PlusIcon />
                        <span>Add Place</span>
                    </button>
                )}
            </div>
        </div>
    );
};

export default PanelHeader;
