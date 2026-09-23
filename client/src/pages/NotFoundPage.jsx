import { Link } from 'react-router';
import NotFoundIllustration from '../components/illustrations/NotFoundIllustration';

function NotFoundPage() {
  return (
    <main className="not-found-page">
      <div className="not-found-page__content">
        <NotFoundIllustration />
        <p className="not-found-page__code">404</p>
        <h1>Page not found</h1>
        <p>We couldn’t find the page you’re looking for.</p>
        <Link className="not-found-page__link" to="/">Back to home</Link>
      </div>
    </main>
  );
}

export default NotFoundPage;
