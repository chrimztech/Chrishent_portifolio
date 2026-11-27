import { Link } from "react-router-dom";

const NotFound = () => (
  <main className="flex min-h-screen items-center justify-center bg-background px-4">
    <div className="text-center">
      <p className="eyebrow mb-3">Error 404</p>
      <h1 className="mb-3 text-4xl font-bold text-foreground">Page not found</h1>
      <p className="mb-8 text-muted-foreground">The page you're looking for doesn't exist or has moved.</p>
      <Link
        to="/"
        className="inline-flex rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
      >
        Back to portfolio
      </Link>
    </div>
  </main>
);

export default NotFound;
