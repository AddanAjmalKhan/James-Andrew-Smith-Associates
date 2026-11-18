import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Heading";

export default function NotFound() {
  return (
    <section className="container-page section-y">
      <Eyebrow>404</Eyebrow>
      <h1 className="mt-5 max-w-3xl text-display-xl font-medium">This page <em className="italic text-champagne-deep">could not be found.</em></h1>
      <div className="mt-10"><Button href="/">Return home</Button></div>
    </section>
  );
}
