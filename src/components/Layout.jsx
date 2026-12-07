import { Link, NavLink, Outlet } from 'react-router-dom';
import React from 'react';

export default function Layout() {
  return (
    <div className="container">
      <header className="header">
        <Link to="/" className="logo">NORTH / FORM</Link>
        <nav className="nav">
          <NavLink to="/" end>Главная</NavLink>
          <NavLink to="/about">О проекте</NavLink>
          <NavLink to="/services">Услуги</NavLink>
          <NavLink to="/portfolio">Портфолио</NavLink>
          <NavLink to="/blog">Блог</NavLink>
          <NavLink to="/contacts">Контакты</NavLink>
        </nav>
        <Link to="/contacts" className="button contact-button">Связаться</Link>
      </header>
      <main><Outlet /></main>
    </div>
  );
}
