import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container section narrow center">
      <h1>404: page not found</h1>
      <p className="lead">This trail leads nowhere. The page you opened does not exist.</p>
      <Link to="/" className="btn btn-primary">Back to home</Link>
    </div>
  );
}
