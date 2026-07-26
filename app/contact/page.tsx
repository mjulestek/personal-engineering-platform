import { Mail, Linkedin, Github } from "lucide-react";
import { PageSection } from "@/components/ui/PageSection";
import { Reveal } from "@/components/ui/Reveal";

export default function ContactPage() {
  return (
    <PageSection>
      <div style={{ display: "grid", gap: 48, gridTemplateColumns: "1fr", maxWidth: 760 }}>
        <Reveal>
          <div className="eng-eyebrow">contact</div>
          <h1 style={{ fontSize: "clamp(1.5rem,3vw,2rem)", marginBottom: 24 }}>Let&apos;s talk</h1>
          <form>
            <div className="eng-field">
              <label htmlFor="name">Name</label>
              <input id="name" type="text" placeholder="Jane Recruiter" />
            </div>
            <div className="eng-field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" placeholder="jane@company.com" />
            </div>
            <div className="eng-field">
              <label htmlFor="msg">Message</label>
              <textarea id="msg" rows={4} placeholder="Tell me about the role…" />
            </div>
            <button type="submit" className="eng-btn eng-btn-primary">Send message</button>
          </form>
        </Reveal>
        <Reveal delay={80} className="eng-contact-list">
          <a href="mailto:mjules.tek@gmail.com">
            <span className="eng-contact-ic"><Mail size={17} /></span>
            <span>mjules.tek@gmail.com</span>
          </a>
          <a href="https://www.linkedin.com/in/jules-munyaneza-40418a364" target="_blank" rel="noopener noreferrer">
            <span className="eng-contact-ic"><Linkedin size={17} /></span>
            <span>linkedin.com/in/jules-munyaneza</span>
          </a>
          <a href="#">
            <span className="eng-contact-ic"><Github size={17} /></span>
            <span>github.com/ — pending your username</span>
          </a>
        </Reveal>
      </div>
    </PageSection>
  );
}
