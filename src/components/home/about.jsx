import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";

import profileImage from "../../assets/static/images/about-profile.png";

const About = ({data, meta}) => {
  const resumeUrl = meta.resume.url.startsWith("http")
    ? meta.resume.url
    : `${import.meta.env.BASE_URL}${meta.resume.url}`;

  return (
    <div className="about-section">
      <div className="about-background-word" aria-hidden="true">
        ABOUT
      </div>

      <div className="about-layout">
        <div className="about-portrait-column reveal">
          <div className="about-section-index">
            <span>02</span>
            <i />
            About
          </div>

          <figure className="about-portrait">
            <div className="about-portrait-accent" aria-hidden="true" />
            <img src={profileImage} alt={`${meta.name}, Backend Engineer`} />
            <figcaption>
              <span>Based in</span>
              <strong>{meta.location}</strong>
            </figcaption>
          </figure>

          <blockquote className="about-quote">
            “{data.details.motto}”
          </blockquote>
        </div>

        <div className="about-copy">
          <div className="about-eyebrow reveal">
            <span /> Beyond the title
          </div>

          <h2 className="about-title reveal">
            Engineer by profession.
            <span>Builder by instinct.</span>
          </h2>

          <div className="about-story reveal">
            <p>{data.details.bio}</p>
            <p>
              I graduated from{" "}
              <a href="https://iiitl.ac.in" target="_blank" rel="noreferrer">
                {data.details.college}
              </a>
              , and I now work across architecture, partner integrations,
              performance, and end-to-end product delivery.
            </p>
          </div>

          <div className="about-principles reveal">
            {data.details.principles.map((principle, index) => (
              <article className="about-principle" key={principle.title}>
                <span>0{index + 1}</span>
                <strong>{principle.title}</strong>
                <p>{principle.description}</p>
              </article>
            ))}
          </div>

          <div className="about-footer reveal">
            <div className="about-personal">
              <span>When I&apos;m offline</span>
              <strong>{data.details.hobbies}</strong>
            </div>

            <a
              className="about-resume-link"
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
            >
              Read my résumé
              <ArrowOutwardIcon fontSize="small" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
