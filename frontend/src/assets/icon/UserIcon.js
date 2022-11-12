import React, {memo} from "react";
function UserIcon() {
    return (
        <svg 
            width="30" 
            height="30" 
            viewBox="0 0 40 40" 
            fill="currentColor" 
            xmlns="http://www.w3.org/2000/svg"
        >
            <circle 
                cx="20" 
                cy="12" 
                r="8" 
                fill="currentColor"
                stroke="white"
            />
            <path 
                d="M9.53466 26.2331C10.5137 23.5343 13.2003 22 16.0712 22H23.9289C26.7997 22 29.4863 23.5343 30.4653 26.2331C31.1638 28.1584 31.822 30.5515 31.9694 33.0005C32.0026 33.5518 31.5523 34 31 34H9C8.44772 34 7.99743 33.5518 8.0306 33.0005C8.17798 30.5515 8.83621 28.1584 9.53466 26.2331Z" 
                fill="currentColor"
                stroke=""
            />
        </svg>
    )
}
export default memo(UserIcon);

