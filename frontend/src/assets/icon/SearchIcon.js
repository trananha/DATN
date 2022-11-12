import React, {memo} from "react";
function SearchIcon() {
    return (
        <svg 
            width="25" 
            height="25" 
            viewBox="0 0 40 40" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
        >
            <circle 
                cx="18.3334" 
                cy="18.3333" 
                r="11.6667" 
                stroke="white" 
                strokeWidth="2"
            />
            <path 
                d="M33.3333 33.3333L28.3333 28.3333" 
                stroke="white" 
                strokeWidth="2" 
                strokeLinecap="round"
            />
        </svg>
    )
}
export default memo(SearchIcon);
