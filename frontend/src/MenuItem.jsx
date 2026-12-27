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
        <li className="row g-2 align-items-center mt-0 pt-2 pb-3">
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
            <div className="col-12 col-md-auto d-flex flex-md-column flex-lg-row align-self-start align-self-lg-center column-gap-2 row-gap-3">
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