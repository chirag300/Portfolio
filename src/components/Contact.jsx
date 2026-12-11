import { contact, person } from "../data/content.js";
import { Arrow } from "./Icons.jsx";

export default function Contact() {
  return (
    <section className="contact" id="contact" data-bg="orange" aria-labelledby="contact-h">
      <h2 className="contact__h" id="contact-h" data-reveal>
        {contact.heading[0]}
        <br />
        {contact.heading[1]}
      </h2>
      <p className="contact__line" data-reveal>
        {contact.line[0]}
        <br />
        {contact.line[1]}
      </p>
      <a className="btn btn--white" href={`mailto:${person.email}`} data-reveal>
        Let's Connect <Arrow />
      </a>
    </section>
  );
}
