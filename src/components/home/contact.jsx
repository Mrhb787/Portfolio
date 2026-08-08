const getPrimaryEmail = (data) =>
  data?.emails?.[0]?.work?.find((entry) => entry.isPrimary)?.email ||
  data?.emails?.[0]?.work?.[0]?.email;

const getSocial = (data, platform) => {
  const socials = [
    ...(data?.socials?.required || []),
    ...(data?.socials?.other || []),
  ];

  return socials.find((social) => social.platform === platform);
};

const ContactLink = ({label, detail, href}) => (
  <a
    className="contact-link"
    href={href}
    target={href.startsWith("http") ? "_blank" : undefined}
    rel={href.startsWith("http") ? "noreferrer" : undefined}
  >
    <span>{label}</span>
    <strong>{detail}</strong>
    <i aria-hidden="true">↗</i>
  </a>
);

const Contact = ({data}) => {
  const email = getPrimaryEmail(data);
  const linkedin = getSocial(data, "linkedin");
  const github = getSocial(data, "github");
  const topmate = getSocial(data, "topmate");
  const leetcode = getSocial(data, "leetcode");

  const handleSubmit = (event) => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const senderName = form.get("name");
    const senderEmail = form.get("email");
    const company = form.get("company");
    const subject = form.get("subject");
    const message = form.get("message");
    const body = [
      `Hi Abhishek,`,
      "",
      message,
      "",
      `From: ${senderName}`,
      `Email: ${senderEmail}`,
      company ? `Company: ${company}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="contact-section">
      <div className="contact-grid" aria-hidden="true" />
      <div className="contact-orbit" aria-hidden="true">
        <i />
        <i />
      </div>

      <div className="contact-shell">
        <header className="contact-heading reveal">
          <span className="contact-eyebrow">05 / Start a conversation</span>
          <h2>
            Have a hard problem?
            <span>Let’s make it simple.</span>
          </h2>
          <div className="contact-heading-meta">
            <p>
              Platform architecture, backend systems, product engineering, or
              an ambitious idea — tell me what you are building and where it
              hurts.
            </p>
            <div>
              <i aria-hidden="true" />
              <span>Available for meaningful conversations</span>
            </div>
          </div>
        </header>

        <div className="contact-layout">
          <aside className="contact-details reveal">
            <div className="contact-direct">
              <span>Prefer email?</span>
              <a href={`mailto:${email}`}>{email}</a>
              <p>
                Based in {data.location}. I usually respond within one to two
                working days.
              </p>
            </div>

            <div className="contact-links" aria-label="Professional profiles">
              {linkedin && (
                <ContactLink
                  label="LinkedIn"
                  detail={`@${linkedin.username}`}
                  href={linkedin.url}
                />
              )}
              {github && (
                <ContactLink
                  label="GitHub"
                  detail={`@${github.username}`}
                  href={github.url}
                />
              )}
              {topmate && (
                <ContactLink
                  label="Topmate"
                  detail="Book a conversation"
                  href={topmate.url}
                />
              )}
              {leetcode && (
                <ContactLink
                  label="LeetCode"
                  detail={`@${leetcode.username}`}
                  href={leetcode.url}
                />
              )}
            </div>
          </aside>

          <div className="contact-form-card reveal">
            <div className="contact-form-heading">
              <div>
                <span>Project brief</span>
                <h3>Send the first signal.</h3>
              </div>
              <i aria-hidden="true">01</i>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <label>
                  <span>Your name</span>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="Name"
                    required
                  />
                </label>
                <label>
                  <span>Email address</span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    required
                  />
                </label>
              </div>

              <div className="contact-form-row">
                <label>
                  <span>Company</span>
                  <input
                    type="text"
                    name="company"
                    autoComplete="organization"
                    placeholder="Optional"
                  />
                </label>
                <label>
                  <span>Subject</span>
                  <input
                    type="text"
                    name="subject"
                    placeholder="What should we discuss?"
                    required
                  />
                </label>
              </div>

              <label className="contact-message-field">
                <span>Tell me about it</span>
                <textarea
                  name="message"
                  rows="6"
                  placeholder="The problem, the context, and what a good outcome looks like..."
                  required
                />
              </label>

              <div className="contact-form-submit">
                <p>
                  Your email app will open with this message ready to send.
                </p>
                <button type="submit">
                  Open email draft
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        <footer className="contact-footer">
          <span>© {new Date().getFullYear()} {data.name}</span>
          <span>Designed for calm under pressure.</span>
          <a href="#home">Back to top ↑</a>
        </footer>
      </div>
    </div>
  );
};

export default Contact;
