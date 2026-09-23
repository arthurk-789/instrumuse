function Brand({ footer = false, href = '/' }) {
  return (
    <a className={`brand${footer ? ' brand--footer' : ''}`} href={href} aria-label="InstruMuse home">
      <span className="brand__mark" aria-hidden="true"><i /><i /><i /></span>
      <span>Instru<span className="brand__accent">Muse</span></span>
    </a>
  );
}

export default Brand;
