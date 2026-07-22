import React from "react";
import "./style.css";
import { MdEmail } from "react-icons/md";
import { IoLogoGithub } from "react-icons/io5";
import { BsFillTelephoneFill } from "react-icons/bs";
import { Link } from "react-router-dom";
const footer = () => {
  return (
    <>
      <footer>
        <div className="footer-box">
          <div >
          <a className="footer-item" href="https://github.com/noname121222">
            <IoLogoGithub className="footer-icon" />
           
              <p className="footer-text">Github</p>
            </a>
          </div>
          <div className="footer-item">
            <BsFillTelephoneFill className="footer-icon" />
            <p className="footer-text">+998-99-232-11-77</p>
          </div>
          <div className="footer-item">
            <MdEmail className="footer-icon" />
            <p className="footer-text">sulaymonmuxamedov2009@gmail.com</p>
          </div>
        </div>
        <div className="footer-border"></div>

        <div className="footer-item2">
            <p>&copy; 2026 Sulaymon Muxamedov. All rigths reserved. </p>
        </div>
      </footer>
    </>
  );
};
export default footer