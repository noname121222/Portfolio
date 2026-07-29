import React from "react";
import "./style.css";
import Logo from "../assets/logo.svg";
import Logo2 from "../assets/logo-white.svg";
import Logo3 from "../assets/Logo2.svg";
import Logo4 from "../assets/Logo3.svg";
import Logo5 from "../assets/Logo4.svg";
import Logo6 from "../assets/Panto.svg";
import { IoIosLink } from "react-icons/io";
import Footer from "./footer";

const Projects = () => {
  return (
    <>
      <section className="projects-container">
        <div className="projects-box">
          <h1 className="home-text">Mening loyihalarim</h1>
          <p className="home-p">
            Yillar davomida ko’plab kichik loyihalar ustida ishladim, ammo aynan
            mana shu loyihalar bilan eng ko’p faxrlanaman.
          </p>
        </div>
        <div>
          <div className="projects-container2">
            <a href="https://cambridge-veb-site-1oz2.vercel.app/">
              <div className="projects-box2">
                <img className="projects-logo" src={Logo} alt="" />
                <img className="projects-logo2" src={Logo2} alt="" />
                <div className="projects-item">
                  <h2 className="projects-text">O‘quv markazi</h2>
                  <p className="projects-p">
                    Ingliz tilini o‘rganish va Cambridge imtihonlariga
                    tayyorgarlik ko‘rishni istaganlar uchun yaratilgan zamonaviy
                    o‘quv markazi veb-sayti.
                  </p>
                  <div className="projects-item2">
                    <IoIosLink className="projects-p2" />
                    <p className="projects-p2">github.com</p>
                  </div>
                </div>
              </div>
            </a>
            <a href="https://panto-ggx5.vercel.app/">
              <div className="projects-box2">
                <img className="projects-logo5" src={Logo5} alt="" />
                <img className="projects-logo6" src={Logo6} alt="" />
                <div className="projects-item">
                  <h2 className="projects-text">Mebel magazini</h2>
                  <p className="projects-p">
                    Figma dizayni asosida yaratilgan adaptiv veb-sayt.
                    Takrorlanuvchi rasm va kartochkalar orqali zamonaviy hamda
                    qulay interfeys yaratilgan.
                  </p>
                  <div className="projects-item2">
                    <IoIosLink className="projects-p2" />
                    <p className="projects-p2">github.com</p>
                  </div>
                </div>
              </div>
            </a>
            <a href="https://boldo-qzfw.vercel.app/">
              <div className="projects-box2">
                <img className="projects-logo3" src={Logo3} alt="" />
                <img className="projects-logo4" src={Logo4} alt="" />
                <div className="projects-item">
                  <h2 className="projects-text">Biznes landing sahifasi</h2>
                  <p className="projects-p">
                    Boldo — zamonaviy va responsive landing page bo‘lib, React,
                    JavaScript, HTML va CSS yordamida ishlab chiqilgan.
                  </p>
                  <div className="projects-item2">
                    <IoIosLink className="projects-p2" />
                    <p className="projects-p2">github.com</p>
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Projects;
