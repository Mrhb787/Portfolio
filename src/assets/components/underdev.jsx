import GitHubIcon from "@mui/icons-material/GitHub";

const UnderDev = () => {
  return (
    <aside className="dev-notice" aria-label="Development preview">
      <span className="dev-notice-pulse" />
      <span>
        <strong>Dev preview</strong>
        <small>Live changes in progress</small>
      </span>
      <a
        href="https://github.com/mrhb787"
        target="_blank"
        rel="noreferrer"
        aria-label="View GitHub profile"
      >
        <GitHubIcon fontSize="small" />
      </a>
    </aside>
  );
};

export default UnderDev;
