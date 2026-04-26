import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="container-page section text-center">
      <p className="heading-eyebrow justify-center">404</p>
      <h1 className="text-display-2">Page introuvable / Page not found</h1>
      <p className="mt-4 text-dust">
        La page demandée n'existe pas. The page you requested could not be found.
      </p>
      <Link href="/" className="btn-primary mt-8 inline-flex">
        Retour à l'accueil / Back home
      </Link>
    </main>
  );
}
