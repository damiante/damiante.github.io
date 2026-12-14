import { type ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Tools", href: "/tools" },
  { name: "Blog", href: "/blog" },
];

export const Navigation = ({ children }: { children?: ReactNode }) => (
  <nav className="rv-nav" aria-label="Site">
    <Link to="/" className="rv-nav__mono" aria-label="DT, home">DT</Link>
    <div className="rv-nav__links">
      {navItems.map((item) => (
        <NavLink key={item.name} to={item.href} end={item.href === "/"} className="rv-eyebrow">
          {item.name}
        </NavLink>
      ))}
    </div>
    {children}
  </nav>
);
