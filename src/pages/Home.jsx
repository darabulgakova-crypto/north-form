import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-text">
          <p className="subtitle">ЦИФРОВАЯ СРЕДА</p>
          <h1>Создаём пространство<br />для ваших идей</h1>
          <p className="description">Продуманный подход, ясная навигация и решения, которые помогают двигаться вперёд.</p>
          <Link to="/about" className="button explore-button">Изучить</Link>
        </div>
        <div className="hero-picture">
          <div className="circle yellow-circle"></div>
          <div className="circle green-circle"></div>
          <div className="picture-label">ФОРМА • ЦВЕТ • СМЫСЛ</div>
        </div>
      </section>
      <section className="cards">
        <div className="card"><span>01</span><h3>Идея</h3></div>
        <div className="card"><span>02</span><h3>Подход</h3></div>
        <div className="card"><span>03</span><h3>Результат</h3></div>
      </section>
    </div>
  );
}
