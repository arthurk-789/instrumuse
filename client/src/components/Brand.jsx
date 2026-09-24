import { Link } from 'react-router';

function Brand({ footer = false, href = '/', to }) {
  const content = (
    <>
      <span className="brand__mark" aria-hidden="true"><i /><i /><i /></span>
      <span>Instru<span className="brand__accent">Muse</span></span>
    </>
  );
  const className = `brand${footer ? ' brand--footer' : ''}`;

  return to
    ? <Link className={className} to={to} aria-label="InstruMuse home">{content}</Link>
    : <a className={className} href={href} aria-label="InstruMuse home">{content}</a>;
}

export default Brand;
