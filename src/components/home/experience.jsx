const MONTH_INDEX = {
  jan: 0,
  january: 0,
  feb: 1,
  february: 1,
  mar: 2,
  march: 2,
  apr: 3,
  april: 3,
  may: 4,
  jun: 5,
  june: 5,
  jul: 6,
  july: 6,
  aug: 7,
  august: 7,
  sep: 8,
  sept: 8,
  september: 8,
  oct: 9,
  october: 9,
  nov: 10,
  november: 10,
  dec: 11,
  december: 11,
};

const getMonthIndex = (dateLabel) => {
  if (!dateLabel) {
    const today = new Date();
    return today.getFullYear() * 12 + today.getMonth();
  }

  const [month, year] = dateLabel.replace(",", "").trim().split(/\s+/);
  return Number(year) * 12 + MONTH_INDEX[month.toLowerCase()];
};

const getOrganizationTenure = (roles) => {
  const start = Math.min(
    ...roles.map((role) => getMonthIndex(role.timeline.startDate)),
  );
  const end = Math.max(
    ...roles.map((role) => getMonthIndex(role.timeline.endDate)),
  );
  const months = end - start + 1;
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;
  const parts = [];

  if (years) parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`);
  if (remainingMonths) parts.push(`${remainingMonths} mos`);

  return {
    months,
    label: parts.join(" ") || "1 mo",
  };
};

const ExperienceProject = ({project, index}) => {
  const hasMetrics = Boolean(project.metrics?.length);

  return (
    <article
      className={`experience-project${
        hasMetrics ? " experience-project--measured" : ""
      }`}
    >
      <span className="experience-project-number">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <h5>{project.title}</h5>
        <p>{project.details}</p>

        {hasMetrics && (
          <div
            className="experience-impact-metrics"
            aria-label={`${project.title} impact metrics`}
          >
            {project.metrics.map((metric) => (
              <div
                className="experience-impact-metric"
                key={`${project.title}-${metric.label}`}
              >
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

const ExperienceRole = ({role, roleIndex}) => {
  const endDate = role.timeline.endDate || "Present";
  const employmentClass = role.employmentType
    .toLowerCase()
    .replace(/\s+/g, "-");

  return (
    <section className="experience-role">
      <header className="experience-role-header">
        <div>
          <span className="experience-role-index">
            Role {String(roleIndex + 1).padStart(2, "0")}
          </span>
          <h4>{role.position}</h4>
        </div>
        <div className="experience-role-meta">
          <span
            className={`experience-employment-badge experience-employment-badge--${employmentClass}`}
          >
            {role.employmentType}
          </span>
          <strong>
            {role.timeline.startDate} - {endDate}
          </strong>
        </div>
      </header>

      <div className="experience-projects">
        {role.projects.map((project, index) => (
          <ExperienceProject
            project={project}
            index={index}
            key={`${role.id}-${project.title}`}
          />
        ))}
      </div>

      <div className="experience-skills" aria-label="Skills used">
        {role.skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </section>
  );
};

const ExperienceOrganization = ({organization, index, maxTenureMonths}) => {
  const roles = [...organization.experience].sort((a, b) => b.id - a.id);
  const tenure = getOrganizationTenure(roles);
  const projectCount = roles.reduce(
    (total, role) => total + role.projects.length,
    0,
  );
  const organizationType = organization.isInternship
    ? "Internship"
    : "Full Time";
  const tenureWidth = `${Math.max(
    8,
    Math.round((tenure.months / maxTenureMonths) * 100),
  )}%`;

  return (
    <details
      className="experience-company reveal"
      open={organization.isCurrentOrganization}
    >
      <summary>
        <div className="experience-company-identity">
          <span className="experience-company-index">
            {String(index + 1).padStart(2, "0")}
          </span>
          <img src={organization.organizationLogo} alt="" loading="lazy" />
          <div>
            <h3>{organization.organizationName}</h3>
            <span>
              {roles.length} {roles.length === 1 ? "role" : "roles"} ·{" "}
              {projectCount} projects
            </span>
          </div>
        </div>

        <div className="experience-company-tenure">
          <div>
            <strong>{tenure.label}</strong>
            <span>across {roles.length === 1 ? "this role" : "all roles"}</span>
          </div>
          <i aria-hidden="true">
            <b style={{width: tenureWidth}} />
          </i>
        </div>

        <div className="experience-company-status">
          <span
            className={`experience-company-type${
              organization.isInternship
                ? " experience-company-type--internship"
                : ""
            }`}
          >
            {organizationType}
          </span>
          {organization.isCurrentOrganization && (
            <span className="experience-current-badge">Current</span>
          )}
          <i className="experience-company-toggle" aria-hidden="true" />
        </div>
      </summary>

      <div className="experience-company-content">
        {roles.map((role, roleIndex) => (
          <ExperienceRole role={role} roleIndex={roleIndex} key={role.id} />
        ))}
      </div>
    </details>
  );
};

const Experience = ({data}) => {
  const {details} = data;
  const fullTimeYears = Math.floor(details.totalFullTimeExperience / 12);
  const projectCount = details.organizations.reduce(
    (organizationTotal, organization) =>
      organizationTotal +
      organization.experience.reduce(
        (roleTotal, role) => roleTotal + role.projects.length,
        0,
      ),
    0,
  );
  const maxTenureMonths = Math.max(
    ...details.organizations.map(
      (organization) => getOrganizationTenure(organization.experience).months,
    ),
  );

  return (
    <div className="experience-section">
      <div className="experience-grid" aria-hidden="true" />
      <div className="experience-edge-lines" aria-hidden="true">
        <i className="experience-edge-line experience-edge-line--left" />
        <i className="experience-edge-line experience-edge-line--right" />
      </div>

      <div className="experience-shell">
        <header className="experience-heading reveal">
          <div>
            <span className="experience-eyebrow">03 / Work history</span>
            <h2>
              Built in production.
              <span>Proven at scale.</span>
            </h2>
          </div>
          <p>
            A timeline of systems, products, and teams I have helped move
            forward - from internships and a startup to high-scale commerce at
            Hyperpure.
          </p>
        </header>

        <div className="experience-layout">
          <aside className="experience-sidebar reveal">
            <div className="experience-stat-grid">
              <div className="experience-stat">
                <strong>{fullTimeYears}+</strong>
                <span>Years full-time</span>
              </div>
              <div className="experience-stat">
                <strong>{details.totalCompaniesWorkedFor}</strong>
                <span>Organizations</span>
              </div>
              <div className="experience-stat">
                <strong>{projectCount}</strong>
                <span>Projects captured</span>
              </div>
              <div className="experience-stat">
                <strong>{details.totalInternshipExperience}</strong>
                <span>Internship months</span>
              </div>
            </div>

            <div className="experience-toolbox">
              <span>Core toolbox</span>
              <div>
                {details.technologies.map((technology) => (
                  <i key={technology.name}>{technology.name}</i>
                ))}
              </div>
            </div>

            <p className="experience-sidebar-note">
              Tenure bars compare time spent at each organization. Open a
              chapter to explore the outcomes behind the work.
            </p>
          </aside>

          <div className="experience-timeline">
            {details.organizations.map((organization, index) => (
              <ExperienceOrganization
                organization={organization}
                index={index}
                maxTenureMonths={maxTenureMonths}
                key={organization.organizationId}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
