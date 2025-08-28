import React from 'react';
import spotify_logo from './logos/Spotify_Logo.png';

const Navbar = ({ handleLogin }) => {
    return (
        <nav className="bg-gray-900 w-full">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">

                {/* Logo */}
                <div className="flex items-center">
                    <span className="text-2xl text-white font-semibold">Moody</span>
                </div>

                {/* Login Button */}
                <div className="hidden w-full md:flex md:w-auto items-center" id="navbar-default">
                    <ul className="font-medium flex p-4 md:p-0 mt-4 border rounded-lg md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-white bg-gray-800 md:dark:bg-gray-900 border-gray-700">
                        <li className="flex items-center">
                            <img src={spotify_logo} alt="Logo" className="h-8 w-auto" />
                            <button className="text-lg py-2 px-3 text-white" onClick={handleLogin}>
                                Login
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
