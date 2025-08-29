import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IoSearch } from "react-icons/io5"; // search icon
import { HiMenu, HiX } from "react-icons/hi"; // hamburger & close icons

export default function Landingpage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

     // Load user from localStorage
  // useEffect(() => {
  //   try {
  //     const savedUser = localStorage.getItem("user");
  //     if (savedUser) {
  //       setUser(JSON.parse(savedUser));
  //     }
  //   } catch (err) {
  //     console.error("Error loading user:", err);
  //     localStorage.removeItem("user");
  //   }
  // }, []);

  // const handleLogout = () => {
  //   localStorage.removeItem("user");
  //   localStorage.removeItem("token");
  //   setUser(null);
  //   navigate("/"); // redirect home
  // };

   useEffect(() => {
    try {
      const savedUser  = localStorage.getItem("user");
      if (savedUser ) {
        setUser (JSON.parse(savedUser ));
      }
    } catch (err) {
      console.error("Error loading user:", err);
      localStorage.removeItem("user");
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser (null);
    navigate("/"); // redirect home
  };

  const renderAvatar = () => {
    if (user && user.name) {
      return (
        <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center">
          {user.name.charAt(0).toUpperCase()}
        </div>
      );
    }
    return null;
  };

  return (
    <div>
      {/* Navbar */}
      <div className="flex items-center justify-between px-6 py-4 bg-white">
        {/* Logo + Brand */}
        <div className="flex items-center gap-3">
          {/* <img src={logo} alt="logo" className="w-15 h-15 object-contain" /> */}
          <a href="/" className="font-bold text-2xl sm:text-3xl flex gap-1">
            <span className="text-blue-600">Career</span>
            <span className="text-emerald-600">Sense</span>
          </a>
        </div>

        {/* Search Bar (hidden on very small screens) */}
        <div className="hidden sm:flex items-center border border-gray-300 rounded-full px-3 py-2 w-80
         transition duration-300 ease-in-out hover:border-blue-800 focus-within:border-blue-800">
          <input
            type="text"
            placeholder="Search"
            className="flex-1 pl-2 outline-none text-gray-600"
          />
          <IoSearch className="text-blue-500 text-2xl cursor-pointer" />
        </div>

        {/* Desktop Buttons */}
         <div className="hidden sm:flex items-center gap-4">
          {user ? (
            <>
              <div className="flex items-center gap-2">
                {renderAvatar()}
                {/* <span className="font-medium">Hi, {user.name}</span> */}
              </div>
              {/* <span className="font-medium">Hi, {user.name}</span> */}
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/signup" className="text-gray-700 font-medium hover:underline">
                Join now
              </Link>
              <Link
                to="/signin"
                className="font-medium px-4 py-2 border border-blue-500 rounded-full text-blue-500 hover:bg-blue-50"
              >
                Sign in
              </Link>
            </>
          )}
        </div>

        {/* <div className="hidden sm:flex items-center gap-4">
          <Link
            to="/signup"
            className="text-gray-700 font-medium hover:underline"
          >
            Join now
          </Link>
          <Link
            to="/signin"
            className="font-medium px-4 py-2 border border-blue-500 rounded-full text-blue-500 hover:bg-blue-50"
          >
            Sign in
          </Link>
        </div> */}

        {/* Mobile Menu Button */}
        <div className="sm:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? (
              <HiX className="text-3xl text-gray-700" />
            ) : (
              <HiMenu className="text-3xl text-gray-700" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}

         {menuOpen && (
        <div className="sm:hidden flex flex-col items-center gap-4 py-4 bg-white border-t border-gray-200">
          {user ? (
            <>
             <div className="flex items-center gap-2">
                {renderAvatar()}
                {/* <span className="font-medium">Hi, {user.name}</span> */}
              </div>
              {/* <span className="font-medium">Hi, {user.name}</span> */}
              <button
                onClick={() => {
                  handleLogout();
                  setMenuOpen(false);
                }}
                className="px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/signup" onClick={() => setMenuOpen(false)}>
                Join now
              </Link>
              <Link to="/signin" onClick={() => setMenuOpen(false)}>
                Sign in
              </Link>
            </>
          )}
        </div>
      )}
    </div>
      /* {menuOpen && (
        <div className="sm:hidden flex flex-col items-center gap-4 py-4 bg-white border-t border-gray-200">
          <Link
            to="/signup"
            className="text-gray-700 font-medium hover:underline"
            onClick={() => setMenuOpen(false)}
          >
            Join now
          </Link>
          <Link
            to="/signin"
            className="font-medium px-4 py-2 border border-blue-500 rounded-full text-blue-500 hover:bg-blue-50"
            onClick={() => setMenuOpen(false)}
          >
            Sign in
          </Link>
        </div>
      )}
    </div> */
  );
} 