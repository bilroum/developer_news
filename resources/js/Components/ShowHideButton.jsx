import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

function ShowHideButton({ type = "button", onClick, show }) {
    return (
        <button
            type={type}
            onClick={onClick}
            className="absolute right-3 top-9 text-sm text-teal-600 hover:cursor-pointer hover:text-teal-500"
        >
            <FontAwesomeIcon icon={show ? faEyeSlash : faEye} />
        </button>
    );
}

export default ShowHideButton;
