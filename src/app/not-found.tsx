import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-wide">
        <div className="max-w-2xl">
          <span className="eyebrow">Error 404</span>
          <h1 className="display-xl mt-5">This page could not be found.</h1>
          <p className="lead mt-5">
            The page may have moved, or the address may be incorrect. You can
            return to the homepage or continue to our practice areas.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/" arrow>
              Return home
            </ButtonLink>
            <ButtonLink href="/services/international-ma" variant="secondary">
              View services
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
