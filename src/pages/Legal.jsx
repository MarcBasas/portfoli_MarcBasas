import { Helmet } from "react-helmet-async";
import "./Legal.css";

// Datos del titular. La LSSI (art. 10) pide también NIF y domicilio: si se dejan en null no se muestran.
const OWNER = {
  name: "Marc Vilarrubias Basas",
  email: "marcbasasdev@gmail.com",
  taxId: null,
  address: null,
};
const LAST_UPDATED = "December 22, 2026";

const ExternalLink = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);

const Legal = () => (
  <>
    <Helmet>
      <title>Legal notice and privacy | Marc Basas</title>
      <meta name="description" content="Legal notice, privacy policy and cookie policy of marcbasas.com." />
      <link rel="canonical" href="https://www.marcbasas.com/legal/" />
    </Helmet>

    <div className="legal-page">
      <div className="legal-content">
        <h1>Legal notice and privacy</h1>
        <p>Last updated: {LAST_UPDATED}</p>

        <section>
          <h2>Who is responsible for this site</h2>
          <ul>
            <li>Owner and data controller: {OWNER.name}</li>
            {OWNER.taxId && <li>Tax ID (NIF): {OWNER.taxId}</li>}
            {OWNER.address && <li>Address: {OWNER.address}</li>}
            <li>Contact: <a href={`mailto:${OWNER.email}`}>{OWNER.email}</a></li>
            <li>Website: https://www.marcbasas.com</li>
          </ul>
          <p>This is the personal portfolio of a web developer. Nothing is sold through it.</p>
        </section>

        <section>
          <h2>Intellectual property</h2>
          <p>
            The design, code and texts of this site belong to its owner. The names, logos and images of
            client projects and third parties belong to their respective owners and are shown to
            illustrate the work.
          </p>
        </section>

        <section>
          <h2>What data is processed</h2>
          <ul>
            <li>
              <strong>Contact by email.</strong> If you write to me, I use your address and message only
              to reply and, where applicable, to prepare or carry out a job. The legal basis is your
              request or the contract. I keep it for as long as needed to handle it and to meet legal
              obligations.
            </li>
            <li>
              <strong>Visit statistics.</strong> Only if you accept, Google Analytics collects data such
              as the pages visited, the type of device and the approximate location. The legal basis is
              your consent, which you can withdraw at any time in Contact &gt; Cookie settings.
            </li>
            <li>
              <strong>Technical data.</strong> The providers that serve the site receive your IP address
              and browser details in order to deliver it and protect it. The legal basis is the
              legitimate interest in running a secure site.
            </li>
          </ul>
          <p>There are no user accounts, no advertising and no automated decisions about you. The forms inside
            the interactive demos are fictional and do not send anything.</p>
        </section>

        <section>
          <h2>Providers involved</h2>
          <ul>
            <li>GitHub Pages, Cloudflare and Render: hosting, delivery and security of the site.</li>
            <li>Google: statistics, only with your consent.</li>
            <li>
              Some interactive demos and the Constellations game load files from Unsplash, cdnjs and
              pygame-web.github.io, which receive your IP address when you open them.
            </li>
          </ul>
          <p>
            Some of these providers may process data outside the European Economic Area, under the
            safeguards described in their own privacy policies.
          </p>
        </section>

        <section>
          <h2>Cookies and local storage</h2>
          <div className="legal-table">
            <table>
              <thead>
                <tr><th>Name</th><th>Provider</th><th>Purpose</th><th>Duration</th></tr>
              </thead>
              <tbody>
                <tr><td>analyticsConsent</td><td>This site</td><td>Remembers your cookie choice (local storage, necessary)</td><td>Until you delete it</td></tr>
                <tr><td>_ga, _ga_*</td><td>Google Analytics</td><td>Tells visits apart for statistics (only if you accept)</td><td>Up to 2 years</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            More about <ExternalLink href="https://policies.google.com/technologies/partner-sites">how Google uses this data</ExternalLink>.
          </p>
        </section>

        <section>
          <h2>Your rights</h2>
          <p>
            You can ask to access, correct, delete or move your data, and to restrict or object to its
            use, by writing to <a href={`mailto:${OWNER.email}`}>{OWNER.email}</a>. If you think your
            data has not been handled properly, you can complain to the{" "}
            <ExternalLink href="https://www.aepd.es">Spanish Data Protection Agency</ExternalLink>.
          </p>
        </section>
      </div>
    </div>
  </>
);

export default Legal;
