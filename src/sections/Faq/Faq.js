import "./Faq.css";
import { faqData } from "../../data/faqData";

// FAQ (#faq): native <details>, the first one open. The left side stays
// sticky on wide screens.
const Faq = () => {
  return (
    <section className="faq" id="faq">
      <div className="wrap">
        <div className="side">
          <span className="tag">FAQ</span>
          <h2>Questions everyone asks</h2>
          <p>Still wondering? Ask at your first visit, no question is too silly.</p>
          <img
            src="/img/ritu-faq.webp"
            width="444"
            height="800"
            loading="lazy"
            alt="Cartoon Dr. Ritu thinking, holding a clipboard, with question marks around her"
          />
        </div>
        <div id="faqs">
          {faqData.map((item, index) => (
            <details key={item.question} open={index === 0}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
      {/* big curve into Meet your orthodontist */}
      <svg className="sep big" viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 80V0Q600 140 1200 0V80Z" fill="#ffffff" />
      </svg>
    </section>
  );
};

export default Faq;
