import apsKanpurLogo from "../../assets/static/images/aps-kanpur.png";

const getScorePercentage = (grade) => {
  const value = Number.parseFloat(grade);

  if (grade.includes("%")) return value;
  if (grade.toLowerCase().includes("cgpa")) return value * 10;

  return value;
};

const EducationRecord = ({record, index, featured = false}) => {
  const scorePercentage = getScorePercentage(record.grade);

  return (
    <article
      className={`education-record reveal${
        featured ? " education-record--featured" : ""
      }`}
    >
      <div className="education-record-index" aria-hidden="true">
        <span>{String(index + 1).padStart(2, "0")}</span>
        <i />
      </div>

      <div className="education-record-main">
        <header className="education-record-header">
          <div className="education-institution">
            <img
              src={record.logo}
              alt={`${record.institution} logo`}
              loading="lazy"
            />
            <div>
              <span>{record.level}</span>
              <h3>{record.institution}</h3>
            </div>
          </div>

          <div className="education-period">
            <span>Academic period</span>
            <strong>
              {record.startYear} — {record.endYear}
            </strong>
          </div>
        </header>

        <div className="education-record-body">
          <div className="education-credential">
            <span>{record.credentialLabel}</span>
            <h4>{record.credential}</h4>
            {record.focus && <p>{record.focus}</p>}
          </div>

          <div
            className="education-score"
            aria-label={`Score ${record.grade}`}
          >
            <div>
              <span>Academic score</span>
              <strong>{record.grade}</strong>
            </div>
            <i aria-hidden="true">
              <b style={{width: `${Math.min(scorePercentage, 100)}%`}} />
            </i>
            <small>{scorePercentage}% of grading scale</small>
          </div>
        </div>

        {record.subjects?.length > 0 && (
          <div className="education-subjects">
            <span>Core subjects</span>
            <div>
              {record.subjects.map((subject) => (
                <i key={subject}>{subject}</i>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
};

const Education = ({data}) => {
  const records = [
    {
      level: "Undergraduate · University",
      institution: data.graduation.instituteName,
      logo: data.graduation.instituteLogo,
      credentialLabel: "Degree",
      credential: `${data.graduation.degree} in ${data.graduation.major}`,
      focus: "Information technology · engineering foundation",
      grade: data.graduation.grade,
      startYear: data.graduation.startYear,
      endYear: data.graduation.endYear,
    },
    {
      level: "Senior Secondary · School",
      institution: data.highSchool.schoolName,
      logo: apsKanpurLogo,
      credentialLabel: "Qualification",
      credential: `Class XII · ${data.highSchool.schoolBoard}`,
      grade: data.highSchool.grade,
      subjects: data.highSchool.subjects,
      startYear: data.highSchool.startYear,
      endYear: data.highSchool.endYear,
    },
    {
      level: "Secondary · School",
      institution: data.juniorHighSchool.schoolName,
      logo: apsKanpurLogo,
      credentialLabel: "Qualification",
      credential: `Class X · ${data.juniorHighSchool.schoolBoard}`,
      grade: data.juniorHighSchool.grade,
      subjects: data.juniorHighSchool.subjects,
      startYear: data.juniorHighSchool.startYear,
      endYear: data.juniorHighSchool.endYear,
    },
  ];
  const earliestYear = Math.min(...records.map((record) => record.startYear));
  const latestYear = Math.max(...records.map((record) => record.endYear));
  const institutionCount = new Set(
    records.map((record) => record.institution),
  ).size;

  return (
    <div className="education-section">
      <div className="education-blueprint" aria-hidden="true" />
      <div className="education-shell">
        <header className="education-heading reveal">
          <div>
            <span className="education-eyebrow">04 / Academic foundation</span>
            <h2>
              Trained to question.
              <span>Built to solve.</span>
            </h2>
          </div>
          <p>
            The formal foundation behind my engineering practice — from
            mathematics and computing fundamentals to information technology at
            IIIT Lucknow.
          </p>
        </header>

        <div className="education-layout">
          <aside className="education-overview reveal">
            <span>Academic journey</span>
            <strong>
              {earliestYear}
              <i>—</i>
              {latestYear}
            </strong>

            <div className="education-overview-line" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>

            <div className="education-overview-stats">
              <div>
                <strong>{records.length}</strong>
                <span>Milestones</span>
              </div>
              <div>
                <strong>{institutionCount}</strong>
                <span>Institutions</span>
              </div>
              <div>
                <strong>{latestYear - earliestYear}</strong>
                <span>Year span</span>
              </div>
            </div>

            <p>
              A continuous path from core sciences to production software
              engineering.
            </p>
          </aside>

          <div className="education-records">
            {records.map((record, index) => (
              <EducationRecord
                record={record}
                index={index}
                featured={index === 0}
                key={`${record.institution}-${record.credential}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;
