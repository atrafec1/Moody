import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Placeholder SVG for an empty profile icon
const EmptyProfileIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a5 5 0 015 5v2a3 3 0 01-3 3h-4a3 3 0 01-3-3V7a5 5 0 015-5zM20 21v1a1 1 0 01-1 1H5a1 1 0 01-1-1v-1" />
    </svg>
);

const DropDownNavbar = () => {
    const [showDropdown, setShowDropdown] = useState(false);

    const toggleDropdown = () => {
        setShowDropdown(!showDropdown);
    };

    return (
        <nav className="bg-gray-900 w-full">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">

                {/* Logo */}
                <div className="flex items-center">
                    <span className="text-2xl text-white font-semibold">Moody</span>
                </div>

                {/* Profile Dropdown */}
                <div className="hidden w-full md:flex md:w-auto items-center relative" id="navbar-default">
                    <div>
                        <button onClick={toggleDropdown} className="flex items-center">
                            {/* Placeholder profile icon using EmptyProfileIcon component */}
                            <EmptyProfileIcon />
                            {/* Down arrow for dropdown */}
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white ml-1" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M6 8l4 4 4-4h-8z" clipRule="evenodd" />
                            </svg>
                        </button>
                        {showDropdown && (
                            <div className="absolute top-full mt-2 w-36 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5">
                                <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                                    <Link className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900" role="menuitem" to="/Profile">Profile</Link>
                                    <Link className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900" role="menuitem" to="/Home">Home</Link>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default DropDownNavbar;
