import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <>
      <h1 className="rv-display">404</h1>
      <p className="note">Page not found</p>
      <div><a className="rv-link" href="/">Return to home →</a></div>
    </>
  );
};

export default NotFound;
