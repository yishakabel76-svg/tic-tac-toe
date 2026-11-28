import { useState } from "react"

function Player({ name, symbol, turn, onChangeName }) {
    const [isEditing, setIsEditing] = useState(false)
    const [editedName, setEditedName] = useState(name)

    function handleEditClick() {
        if (isEditing) {
            onChangeName(symbol, editedName.trim() || name)
        } else {
            setEditedName(name)
        }

        setIsEditing((editing) => !editing)
    }

    function handleChange(event) {
        setEditedName(event.target.value)
    }

    return (
        <li className={turn ? "active" : undefined}>
            <span className="player">
                {isEditing ? (
                    <input
                        type="text"
                        required
                        value={editedName}
                        onChange={handleChange}
                        aria-label={`${symbol} player name`}
                    />
                ) : (
                    <span className="player-name">{name}</span>
                )}
                <span className="player-symbol">{symbol}</span>
            </span>
            <button type="button" onClick={handleEditClick}>
                {isEditing ? "Save" : "Edit"}
            </button>
        </li>
    )
}

export default Player;