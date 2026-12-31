import { ContactBanner } from "./home/contact-banner";
import { Hero } from "./home/hero";
import { Portfolio } from "./home/portfolio";

/** Home page. The header and footer come from layout.tsx. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Portfolio />
      <ContactBanner />
    </>
  );
}