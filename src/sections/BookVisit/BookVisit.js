import "./BookVisit.css";
import AppointmentForm from "./components/AppointmentForm";

// Book a visit (#book): phone / WhatsApp, email and hours on the left, the
// appointment request form on the right (AppointmentForm)
const BookVisit = () => {
  return (
    <section className="book" id="book">
      <div className="wrap">
        <div>
          <div className="brow">
            <div>
              <span className="tag">Book a visit</span>
              <h2>Come say hi!</h2>
              <p className="i">
                Your first visit is a relaxed check-up and chat. Bring your questions, and your parents if you're a kid.
              </p>
            </div>
            <img
              src="/img/ritu-welcome.webp"
              width="475"
              height="800"
              loading="lazy"
              alt="Cartoon Dr. Ritu waving and holding a pink appointment calendar"
            />
          </div>
          <div className="contact">
            <div>
              <i>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z" />
                </svg>
              </i>
              <b>Phone</b>
              <span>
                <a href="tel:+918433281229" className="cl">
                  +91 84332 81229
                </a>{" "}
                ·{" "}
                <a href="https://wa.me/918433281229" className="cl">
                  WhatsApp
                </a>
              </span>
            </div>
            <div>
              <i>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
              </i>
              <b>Email</b>
              <a href="mailto:sonali.ritu.15@gmail.com" className="cl">
                sonali.ritu.15@gmail.com
              </a>
            </div>
            <div>
              <i>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
              </i>
              <b>Hours</b>
              <span style={{ fontWeight: 700 }}>10 am – 6 pm</span>
            </div>
          </div>
        </div>
        <AppointmentForm />
      </div>
    </section>
  );
};

export default BookVisit;
