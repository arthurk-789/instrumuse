import { Link } from 'react-router';

function NotFoundPage() {
  return (
    <main className="not-found-page">
      <div className="not-found-page__content">
        <svg className="not-found-page__illustration" viewBox="0 0 160 160" role="img" aria-labelledby="not-found-illustration-title" fill="none">
          <title id="not-found-illustration-title">A smiling music note</title>
          <circle className="not-found-page__illustration-halo" cx="80" cy="80" r="66" />
          <circle className="not-found-page__illustration-center" cx="80" cy="80" r="52" />
          <circle className="not-found-page__illustration-spark" cx="42" cy="48" r="4" />
          <circle className="not-found-page__illustration-spark" cx="128" cy="106" r="3" />
          <path className="not-found-page__illustration-stem" d="M91 99V53l27-7v40" />
          <path className="not-found-page__illustration-beam" d="m91 53 27-7v12l-27 7z" />
          <ellipse className="not-found-page__illustration-note" cx="73" cy="101" rx="24" ry="19" transform="rotate(-12 73 101)" />
          <ellipse className="not-found-page__illustration-note" cx="102" cy="87" rx="19" ry="15" transform="rotate(-12 102 87)" />
          <circle className="not-found-page__illustration-eye" cx="66" cy="97" r="2" />
          <circle className="not-found-page__illustration-eye" cx="77" cy="95" r="2" />
          <path className="not-found-page__illustration-smile" d="M67 105c4 4 9 4 13-1" />
        </svg>
        <p className="not-found-page__code">404</p>
        <h1>Page not found</h1>
        <p>We couldn’t find the page you’re looking for.</p>
        <Link className="not-found-page__link" to="/">Back to home</Link>
      </div>
    </main>
  );
}

export default NotFoundPage;
