import React, { useState } from "react";
import { Outlet, Link } from "react-router-dom";
import Navigation from "./Navigation";
import { BsMoonStars } from "react-icons/bs";
import { IoSunnyOutline } from "react-icons/io5";

const Layout = ({dark,setDark}) => {
  return (
    <div className={dark ? "dark" : "light"}>
     <div className="nav-container2">
     <nav className="nav-container">
        <div className="nav-box">
          <h1 className="nav-text">M<span className="nav-gradient">.</span></h1>
          <div className="nav-item">
            <Link to={"/"}>
              <p>Bosh sahifa</p>
            </Link>
            <Link to={"/about"}>
              <p>Men haqimda</p>
            </Link>
            <Link to={"/projects"}>
              <p>Loyihalar</p>
            </Link>
            <Link to={"/blog"}>
              <p>Tajriba</p>
            </Link>
          </div>
          <div className="nav-box2">
         
          <Navigation  dark={dark} setDark={setDark} />

            <div className="nav-border"></div>
            <button onClick={() => setDark(!dark)}>
              {dark ? <BsMoonStars className="dark-btn" /> : <IoSunnyOutline className="white-btn"/>}
            </button>
          </div>
        </div>
      </nav>
     </div>

      <div>
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
