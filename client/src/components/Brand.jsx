import { Link } from 'react-router';

function Brand({ footer = false, href = '/', to }) {
  const content = (
    <>
      <img className="brand__mark" src="/instrumuse_logo.png" alt="" width="36" height="36" />
      <span className="brand__wordmark">Instru<span className="brand__accent">Muse</span></span>
    </>
  );
  const className = `brand${footer ? ' brand--footer' : ''}`;

  return to
    ? <Link className={className} to={to} aria-label="InstruMuse home">{content}</Link>
    : <a className={className} href={href} aria-label="InstruMuse home">{content}</a>;
}

export default Brand;
