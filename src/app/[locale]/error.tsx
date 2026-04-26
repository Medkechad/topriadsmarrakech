'use client';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="container-page section text-center">
      <h1 className="text-display-2">Une erreur est survenue</h1>
      <p className="mt-4 text-dust">{error.message}</p>
      <button onClick={reset} className="btn-primary mt-8">
        Réessayer
      </button>
    </main>
  );
}
