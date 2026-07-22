import React from "react";
import "./style.css";
import Footer from "./footer";
import { FaHtml5 } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa";
import { FaJsSquare } from "react-icons/fa";
import { FaReact } from "react-icons/fa6";
import { RiTailwindCssFill } from "react-icons/ri";
import { IoLogoGithub } from "react-icons/io5";
import { VscVm } from "react-icons/vsc";
import ReactCountryFlag from "react-country-flag";
import { IoMdSchool } from "react-icons/io";
import { FaSchool } from "react-icons/fa";

const About = () => {
  return (
    <>
      <section>
        <div className="about-box">
          <div className="about-item2">
            <h1 className="home-text">Salom, men</h1>
            <span className="home-text">Sulaymon Muhamedov</span>
          </div>
          <div className="about-item">
            <p className="home-p">
              Men Toshkent shahrida tug‘ilib o‘sganman. Men Frontend
              dasturchiman. Yoshligimdan o‘yin o‘ynashni juda yaxshi ko‘rardim.
              Dasturlashga qiziqishimdan oldin o‘yinlar yoki veb-ilovalar
              yaratish juda murakkab ish deb o‘ylardim.
            </p>
            <p className="home-p">
              Shu sababli dasturlashga qiziqmasdim. Lekin ikki yil oldin do‘stim
              menga dasturlash juda qiziqarli ekanini tushuntirdi. Shundan so‘ng
              biz birgalikda dasturlash kurslariga borishni boshladik. Dastlab
              dasturlash menga juda qiyin tuyuldi. Ammo birinchi veb-ilovamni
              yaratganimdan keyin juda xursand bo‘ldim.
            </p>
            <p className="home-p">
              O‘sha paytda shuni tushundimki, dasturlash qiyin bo‘lsa ham, o‘z
              qo‘ling bilan nimadir yaratish insonga katta quvonch bag‘ishlar
              ekan.
            </p>
          </div>
         <div className="about-container">
         <div className="about-item3">
            <div className="about-text">
              <h1 className="about-h">Dasturlash tillari</h1>
              <ul>
                <li>
                  <FaHtml5 className="about-icon" />
                  HTML
                </li>
                <li>
                  <FaCss3Alt className="about-icon" />
                  CSS
                </li>
                <li>
                  <FaJsSquare className="about-icon" />
                  JavaScript
                </li>
                <li>
                  <FaReact className="about-icon" /> React
                </li>
              </ul>
            </div>

            <div className="about-text">
              <h1 className="about-h">Qoshimcha bilimlar</h1>
              <ul>
                <li>
                  <RiTailwindCssFill className="about-icon" />
                  Tailwind CSS
                </li>
                <li>
                  <IoLogoGithub className="about-icon" />
                  GitHub
                </li>
                <li>
                  <VscVm className="about-icon" />
                  Responsive Web Design
                </li>
              </ul>
            </div>
          </div>
          <div className="about-item4">
            <div className="about-text">
              <h1 className="about-h">Tillar</h1>
              <ul>
  <li><ReactCountryFlag countryCode="UZ" svg /> O'zbek</li>
  <li><ReactCountryFlag countryCode="RU" svg /> Rus</li>
  <li><ReactCountryFlag countryCode="GB" svg /> Ingliz</li>
</ul>
            </div>

            <div className="about-text">
              <h1 className="about-h">Ta’lim</h1>
              <ul>
                <li>< IoMdSchool className="about-icon"/>178 Maktab</li>
                <li><FaSchool className="about-icon"/>NAQSH ACADEMY IT kursi</li>
              </ul>
            </div>
          </div>
         </div>
        </div>
        <Footer />
      </section>
    </>
  );
};

export default About;
