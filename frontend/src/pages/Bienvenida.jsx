import { useEffect } from "react";
import { Link, Navigate } from "react-router-dom";
import { getUser, isLogged } from "../services/auth";
import { buildClubWhatsappUrl } from "../services/whatsappLinks";
import ContactoClub, { IconoWhatsapp } from "../components/ContactoClub";
import "./bienvenida.css";

const MENSAJE_ALUMNO = "Hola, ya he creado mi cuenta en la web de NaniPadel. Soy alumno de la escuela. El nombre del alumno es: ";

function primerNombre(user) {
  const nombre = String(user?.nombre || "").trim();
  return nombre ? nombre.split(/\s+/)[0] : "";
}

function Flecha() {
  return (
    <svg className="bienvFlecha" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function Bienvenida() {
  useEffect(() => {
    document.title = "Bienvenido | NaniPadel";
    window.scrollTo(0, 0);
  }, []);

  if (!isLogged()) return <Navigate to="/login" replace />;

  const nombre = primerNombre(getUser());

  return (
    <section className="bienvPage" aria-labelledby="bienv-titulo">
      <div className="bienvCard">
        <svg className="bienvCheck" viewBox="0 0 72 72" width="84" height="84" aria-hidden="true">
          <circle className="bienvCheckFondo" cx="36" cy="36" r="33" />
          <path className="bienvCheckTrazo" d="M21 37.5l10.5 10.5L52 25" pathLength="1" />
        </svg>

        <h1 id="bienv-titulo">¡Bienvenido{nombre ? `, ${nombre}` : ""}!</h1>
        <p className="bienvSub">Tu cuenta está lista. ¿Qué quieres hacer ahora?</p>

        <nav className="bienvAcciones" aria-label="Primeros pasos">
          <Link className="bienvBtn isPrincipal" to="/reservas">
            <span>Reservar una pista</span>
            <Flecha />
          </Link>
          <Link className="bienvBtn" to="/clases">
            <span>Ver clases y encontrar mi grupo</span>
            <Flecha />
          </Link>
          <Link className="bienvBtn" to="/estado-pista">
            <span>Ver si se puede jugar hoy</span>
            <Flecha />
          </Link>
        </nav>

        <div className="bienvAlumno">
          <h2>¿Ya eres alumno de la escuela?</h2>
          <p>
            Tu cuenta no se enlaza sola con la ficha del alumno. Escríbenos por WhatsApp con el nombre del alumno
            y enlazamos tu cuenta. Hasta entonces, en «Clases» verás la información general.
          </p>
          <a className="bienvBtn isWhatsapp" href={buildClubWhatsappUrl(MENSAJE_ALUMNO)} target="_blank" rel="noopener noreferrer">
            <IconoWhatsapp />
            <span>Soy alumno: avisar por WhatsApp</span>
          </a>
        </div>

        <details className="bienvApp">
          <summary>Ten la app a mano</summary>
          <p>Así tendrás NaniPadel en la pantalla de inicio del móvil, como una aplicación más.</p>
          <h3>iPhone (Safari)</h3>
          <p>Toca el botón <strong>Compartir</strong> (el cuadrado con una flecha hacia arriba) y elige <strong>Añadir a pantalla de inicio</strong>.</p>
          <h3>Android (Chrome)</h3>
          <p>Toca el menú <strong>⋮</strong> (tres puntos, arriba a la derecha) y elige <strong>Añadir a pantalla de inicio</strong>.</p>
        </details>

        <div className="bienvContacto">
          <p>¿Necesitas ayuda? Estamos para lo que haga falta.</p>
          <ContactoClub compacto mensaje="Hola, acabo de crear mi cuenta en NaniPadel y necesito ayuda" />
        </div>
      </div>
    </section>
  );
}
