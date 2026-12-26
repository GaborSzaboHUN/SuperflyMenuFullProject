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
        <li className="row g-2 align-items-center py-3 border-bottom">
            <div className="col-12 col-md">
                <div className="row gx-2 gy-3">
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
                    className={`btn flex-fill ${isEdited ? "btn-success" : "btn-primary"}`}
                    type="button"
                    title={isEdited ? "Mentés" : "Szerkesztés"}
                    aria-label={isEdited ? "Mentés" : "Szerkesztés"}
                    onClick={() => { isEdited 
                        ? handleSave() 
                        : startEditing(item) }}>{<i className={isEdited ? "bi bi-check-lg" : "bi bi-pencil"}></i>}
                </button>
                <button
                    className={`btn flex-fill ${item.visible ? "btn-warning" : "btn-light"}`}
                    type="button" 
                    title={item.visible ? "Elrejtés" : "Megjelenítés"}
                    aria-label={item.visible ? "Elrejtés" : "Megjelenítés"}
                    onClick={() => handleToggleVisible()}
                    disabled={isEdited}
                >
                    {item.visible 
                        ? <i className="bi bi-eye-slash"></i>
                        : <i className="bi bi-eye"></i>
                    }
                </button>
                <button
                    className="btn btn-danger flex-fill"
                    type="button" 
                    title="Törlés"
                    aria-label="Törlés"
                    onClick={() => handleDelete()}
                    disabled={isEdited}
                >
                    <i className="bi bi-trash"></i>
                </button>
            </div>
        </li>
    );
}

export default MenuItem;