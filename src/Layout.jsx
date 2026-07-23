import React, { useState } from "react";
import { Outlet, Link ,NavLink} from "react-router-dom";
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
            <NavLink to={"/"} className={({isActive}) => isActive ? "nav-p active" : "nav-p"}>
              Bosh sahifa
            </NavLink>
            <NavLink to={"/about"} className={({isActive}) => isActive ? "nav-p active" : "nav-p"}>
              Men haqimda
            </NavLink>
            <NavLink to={"/projects"} className={({isActive}) => isActive ? "nav-p active" : "nav-p"}>
              Loyihalar
            </NavLink>
            <NavLink to={"/blog"} className={({isActive}) => isActive ? "nav-p active" : "nav-p"}>
              Tajriba
            </NavLink>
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
