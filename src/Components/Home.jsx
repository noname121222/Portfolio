import React from "react";
import './style.css'
import Footer from'./footer'

const Home = () => {
  return (
    <>
   <section>
  <div className="home-box">
  <div className="home-item">
  <h1 className="home-text">Salom, men</h1>
      <span className="home-text">Sulaymon Muhamedov</span>
  </div>
      <p className="home-p">
        Men Frontend dasturchi.Men React, JavaCript, HTML va CSS yordamida
        zamonaviy veb-ilovalar yarataman.
      </p>
   
  </div>
  <Footer/>
   </section>
    </>
  );
};

export default Home;
