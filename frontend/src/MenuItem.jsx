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
        <li className="row g-2 align-items-center py-2 border-bottom">
            <div className="col-12 col-md">
                <div className="row g-2">
                    <ItemFields 
                        idPrefix={item.id}
                        values={valueSource}
                        readOnly={!isEdited}
                        handleTextChange={handleTextChange}
                        handlePriceChange={handlePriceChange}
                    />
                </div>
            </div>
            <div className="col-12 col-md-auto d-flex flex-md-column flex-lg-row gap-2">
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
            </div>
        </li>
    );
}

export default MenuItem;