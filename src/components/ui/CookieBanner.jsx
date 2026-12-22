import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { saveConsent } from "../../utils/analytics";
import "./CookieBanner.css";

/**
 * Aviso de cookies. Aceptar y rechazar tienen el mismo peso visual a propósito.
 * @param {Function} onClose - Se llama cuando el visitante ha elegido
 */
const CookieBanner = ({ onClose }) => {
  const choose = (isGranted) => {
    saveConsent(isGranted);
    onClose();
  };

  return (
    <section className="cookie-banner" aria-label="Cookie consent">
      <p>
        This site uses Google Analytics cookies to understand how it is visited. They are only
        set if you accept, and you can change your mind in Contact.{" "}
        <Link to="/legal/">Privacy policy</Link>
      </p>
      <div className="cookie-banner__actions">
        <button type="button" onClick={() => choose(false)}>Reject</button>
        <button type="button" onClick={() => choose(true)}>Accept</button>
      </div>
    </section>
  );
};

CookieBanner.propTypes = {
  onClose: PropTypes.func.isRequired,
};

export default CookieBanner;
