import React, { useEffect } from "react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./App.css";
import { IoIosMenu } from "react-icons/io";
import { IoIosClose } from "react-icons/io";
const Navigation = () => {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);
  const location = useLocation();
  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <>
      <button className=" navigation-button " onClick={() => setOpen(!open)}>
        {open ? (
          <IoIosClose className="menu-logo" />
        ) : (
          <IoIosMenu className="navigation-logo" />
        )}
      </button>
      {open && (
        <div className="menu-container">
          <nav className="menu">
            <div className="menu-box">
              <Link
                to={"/"}
                className={`box-btn ${
                  location.pathname === "/" ? "active" : ""
                }`}
                onClick={closeMenu}
              >
                <button>Bosh sahifa</button>
              </Link>
              <Link
                to={"/about"}
                className={`box-btn ${
                  location.pathname === "/about" ? "active" : ""
                }`}
                onClick={closeMenu}
              >
                <button>Men haqimda</button>
              </Link>
              <Link
                to={"/projects"}
                className={`box-btn ${
                  location.pathname === "/projects" ? "active" : ""
                }`} onClick={closeMenu}
              >
                <button>Loyihalar</button>
              </Link>
              <Link
                to={"/blog"}
                className={`box-btn ${
                  location.pathname === "/blog" ? "active" : ""
                }`} onClick={closeMenu}
              >
                <button>Tajriba</button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};

export default Navigation;
