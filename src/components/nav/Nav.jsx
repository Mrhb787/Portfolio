import {useRef} from "react";
import {AppBar, Toolbar, Typography} from "@mui/material";
import NavLinks from "./NavLinks";
import "../../assets/static/nav.css";

const Nav = ({data}) => {
  const navRef = useRef(null);

  const handlePointerMove = (event) => {
    const nav = navRef.current;

    if (!nav) return;

    const bounds = nav.getBoundingClientRect();
    nav.style.setProperty("--glass-x", `${event.clientX - bounds.left}px`);
    nav.style.setProperty("--glass-y", `${event.clientY - bounds.top}px`);
  };

  const resetGlassHighlight = () => {
    navRef.current?.style.setProperty("--glass-x", "50%");
    navRef.current?.style.setProperty("--glass-y", "0px");
  };

  return (
    <AppBar
      className="liquid-nav"
      position="sticky"
      ref={navRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetGlassHighlight}
    >
      <Toolbar className="nav-toolbar">
        <div className="nav-head">
          <Typography className="nav-title">{data.navTitle}</Typography>
        </div>
        <NavLinks data={data.navLinks} />
      </Toolbar>
    </AppBar>
  );
};
export default Nav;
