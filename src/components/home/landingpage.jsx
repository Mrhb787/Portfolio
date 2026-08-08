import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import FileDownloadIcon from "@mui/icons-material/FileDownload";

import {dispatchDriveDownloadLink} from "../../assets/utils";

const HeroMetric = ({value, label}) => {
  return (
    <div className="hero-metric">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
};

const LandingPage = ({
  data,
  meta,
  resume,
  experienceMonths,
  currentOrganization,
}) => {
  const experienceYears = Math.max(1, Math.floor(experienceMonths / 12));
  const currentExperience = currentOrganization?.experience?.[0];
  const organizationName = currentOrganization?.organizationName?.replace(
    " Lmt.",
    "",
  );
  const coreStack = currentExperience?.skills?.slice(0, 4).join(" / ");
  const resumeUrl = resume.url.startsWith("http")
    ? dispatchDriveDownloadLink(resume.url)
    : `${import.meta.env.BASE_URL}${resume.url}`;

  return (
    <div className="landing-hero">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-two" aria-hidden="true" />

      <div className="hero-content">
        <div className="hero-copy">
          <div className="hero-kicker hero-enter hero-enter-one">
            <span className="hero-kicker-line" />
            Hello, I&apos;m {meta.name}
          </div>

          <h1 className="hero-title hero-enter hero-enter-two">
            Systems that stay
            <span>calm</span>
            under pressure.
          </h1>

          <div className="hero-role hero-enter hero-enter-three">
            <span>{data.designation}</span>
            <span className="hero-role-location">{meta.location} / Remote</span>
          </div>

          <p className="hero-intro hero-enter hero-enter-three">{data.intro}</p>

          <div className="hero-actions hero-enter hero-enter-four">
            <a className="hero-button hero-button-primary" href="#contact">
              Start a conversation
              <ArrowOutwardIcon fontSize="small" />
            </a>
            <a
              className="hero-button hero-button-secondary"
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
            >
              <FileDownloadIcon fontSize="small" />
              Download résumé
            </a>
          </div>

          <div className="hero-metrics hero-enter hero-enter-five">
            <HeroMetric value={`${experienceYears}+`} label="Years building" />
            <HeroMetric value="Go" label="Backend core" />
            <HeroMetric value="Kafka" label="Event driven" />
          </div>
        </div>

        <div className="hero-visual hero-enter hero-enter-two">
          <div className="hero-sun" aria-hidden="true">
            <span />
          </div>
          <div
            className="hero-character"
            style={{backgroundImage: `url(${data.bgImage})`}}
            role="img"
            aria-label="Anime hero artwork"
          />

          <div className="hero-hud hero-hud-top">
            <span className="hero-hud-label">Current mission</span>
            <strong>{currentExperience?.position || "Backend Engineer"}</strong>
            <span>@ {organizationName || "Building at scale"}</span>
          </div>

          <div className="hero-hud hero-hud-bottom">
            <span className="hero-hud-label">Core stack</span>
            <strong>{coreStack || "Go / Kafka / Redis / React"}</strong>
            <span className="hero-system-status">
              <i /> All systems focused
            </span>
          </div>
        </div>
      </div>

      <a className="hero-scroll" href="#about" aria-label="Scroll to About">
        <span>Scroll to explore</span>
        <i />
      </a>
    </div>
  );
};

export default LandingPage;
