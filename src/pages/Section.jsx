import React from 'react';

export default function Section({ title, description }) {
  return (
    <section className="section-page">
      <p className="subtitle">NORTH / FORM</p>
      <h1>{title}</h1>
      <p className="description">{description}</p>
    </section>
  );
}
