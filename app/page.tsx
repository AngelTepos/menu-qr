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

  const obtenerSaludo = () => {
  const hora = new Date().getHours();

    if (hora >= 6 && hora < 12) {
      return "buen día";
    }

    if (hora >= 12 && hora < 19) {
      return "buena tarde";
    }

    return "buena noche";
  };

  const mensajeWhatsApp = encodeURIComponent(
    `Hola, ${obtenerSaludo()}. Quiero hacer un pedido para Los Teporochos.`
  );

  const urlWhatsApp = `https://wa.me/5215539855528?text=${mensajeWhatsApp}`;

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
          <div className="menu-top">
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

              <a
                href={urlWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-order-button"
              >
              <span className="whatsapp-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 32 32"
                  className="whatsapp-svg"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M16 3C8.83 3 3 8.65 3 15.6c0 2.44.73 4.72 1.98 6.65L3.5 29l6.98-1.78A13.23 13.23 0 0 0 16 28.2c7.17 0 13-5.65 13-12.6S23.17 3 16 3Z"
                    fill="currentColor"
                  />
                  <path
                    d="M22.9 19.24c-.3-.15-1.78-.86-2.06-.96-.28-.1-.48-.15-.68.15-.2.3-.78.96-.96 1.16-.18.2-.35.22-.65.07-.3-.15-1.27-.46-2.42-1.47-.9-.78-1.5-1.75-1.67-2.05-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.68-1.6-.93-2.2-.24-.58-.49-.5-.68-.5h-.58c-.2 0-.52.07-.8.37-.28.3-1.05 1-1.05 2.45s1.08 2.85 1.23 3.05c.15.2 2.13 3.17 5.16 4.45.72.3 1.28.48 1.72.62.72.22 1.38.19 1.9.12.58-.08 1.78-.71 2.03-1.4.25-.68.25-1.27.18-1.4-.07-.13-.27-.2-.57-.35Z"
                    fill="#ffffff"
                  />
                </svg>
              </span>
              <span>Ordena por WhatsApp</span>
             
            </a>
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