
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <span className="not-found-code">404</span>
      <h1>Oops! Recipe not found.</h1>
      <p>
        Looks like this recipe is missing from our kitchen.
        Let's find something delicious instead!
      </p>

      <Link href="/" className="home-button">
        Back to Home
      </Link>
    </main>
  );
}
