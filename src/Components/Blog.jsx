import React from "react";
import './style.css'
import Footer from './footer'

const Blog = () => {
  return (
    <>
      <section>
        <div className="blog-box">
          <h1 className="home-text">Tajriba</h1>
          <p className="home-p">
            Hozircha tijorat loyihalarida ishlash tajribam yo’q. Biroq, React,
            JavaScript, HTML va CSS yordamida bir nechta o’quv hamda shaxsiy
            loyihalarni yaratdim. Har bir loyiha orqali amaliy tajribamni
            oshirib bormoqdaman va yangi texnologiyalarni o’rganishda davom
            etyapman.
          </p>
        </div>
        <Footer/>
      </section>
    </>
  );
};

export default Blog;
