"use client";

import { useState } from "react";

export default function Page() {
  const [mostrarMenu, setMostrarMenu] = useState(false);

  const verMenu = () => {
    setMostrarMenu(true);

    setTimeout(() => {
      const menu = document.getElementById("menu");
      menu?.scrollIntoView({ behavior: "smooth" });
    }, 150);
  };

  const palabra = "Teporochos";

  return (
    <main className="main-page">
     <div className="fire-bottom" />
      <section className="welcome-section">
        <div className="welcome-bg" />

        <div className="welcome-content">
          <p className="welcome-label">
            MENÚ DIGITAL
          </p>

          <h1 className="welcome-title">
            Bienvenido a

            <span className="brand-netflix" aria-label="Los Teporochos">
              <span className="brand-los-script">
                Los
              </span>

              <span className="brand-script">
                {palabra.split("").map((letter, index) => (
                  <span
                    key={index}
                    className={`netflix-letter ${
                      index >= 6 ? "letter-red" : "letter-white"
                    }`}
                    style={{ animationDelay: `${0.18 + index * 0.08}s` }}
                  >
                    {letter}
                  </span>
                ))}
              </span>
            </span>
          </h1>

          <p className="welcome-subtitle">
            Tacos de corte • Parrilla mexicana
          </p>

          <p className="welcome-text">
            Gracias por visitarnos. Presiona el botón para consultar nuestro menú.
          </p>

          <button
            type="button"
            onClick={verMenu}
            className="menu-button"
          >
            Ver menú
          </button>

          {!mostrarMenu && (
            <p className="scroll-hint">
              El menú se desplegará aquí mismo.
            </p>
          )}
        </div>
      </section>

      {mostrarMenu && (
        <section id="menu" className="menu-section">
          <div className="menu-header">
            <p className="menu-label">
              LOS TEPOROCHOS
            </p>

            <h2>
              Nuestro Menú
            </h2>

            <p>
              Revisa nuestras opciones y disfruta tu comida.
            </p>
          </div>

          <div className="menu-card">
            <img
              src="/Menu_Teporochos.jpg"
              alt="Menú Los Teporochos"
              className="menu-image"
            />
          </div>
        </section>
      )}
    </main>
  );
}