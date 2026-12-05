import React from "react";
import ItemFields from "./ItemFields";

const MenuItem = ({
    item,
    draft,
    editingItemId,
    handleTextChange,
    handlePriceChange,
    startEditing,
    handleSave,
    handleToggleVisible,
    handleDelete,
}) => {
    const isEdited = editingItemId === item.id;
    const valueSource = isEdited ? draft : item;

    return (
        <li>
            <ItemFields 
                idPrefix={item.id}
                values={valueSource}
                readOnly={!isEdited}
                handleTextChange={handleTextChange}
                handlePriceChange={handlePriceChange}
            />
            <button 
                type="button" 
                onClick={() => { isEdited 
                    ? handleSave() 
                    : startEditing(item) }}>{isEdited 
                        ? 'Mentés' 
                        : 'Szerkesztés'}
            </button>
            <button 
                type="button" 
                onClick={() => handleToggleVisible()}
                disabled={isEdited}
            >
                {item.visible ? 'Elrejtés' : 'Megjelenítés'}
            </button>
            <button 
                type="button" 
                onClick={() => handleDelete()}
                disabled={isEdited}
            >
                Törlés
            </button>
        </li>
    );
}

export default MenuItem;