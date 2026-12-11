import Link from "next/link";

export default function AdminLayout() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-16">
      <section className="max-w-xl text-center">
        <h1 className="font-heading text-3xl font-bold text-foreground">
          Admin editing is unavailable
        </h1>
        <p className="mt-4 text-muted">
          This portfolio is deployed as a static site. Update the content in
          <code className="mx-1 rounded bg-black/5 px-1.5 py-0.5">
            frontend/lib/site-content.json
          </code>
          and redeploy to publish changes.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block font-semibold text-foreground underline"
        >
          Return to the portfolio
        </Link>
      </section>
    </main>
  );
}
