import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Section from './pages/Section.jsx';
import './App.css';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<Section title="О проекте" description="Создаём цифровое пространство для ваших идей." />} />
        <Route path="services" element={<Section title="Услуги" description="Разработка и дизайн цифровых решений." />} />
        <Route path="portfolio" element={<Section title="Портфолио" description="Наши проекты и реализованные идеи." />} />
        <Route path="blog" element={<Section title="Блог" description="Новости и полезные материалы." />} />
        <Route path="contacts" element={<Section title="Контакты" description="Свяжитесь с нами для обсуждения вашего проекта." />} />
        <Route path="*" element={<Section title="Страница не найдена" description="Выберите раздел в меню." />} />
      </Route>
    </Routes>
  );
}
