import Button from "@/components/Button";

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center bg-brand px-6 text-center text-white">
      <div>
        <p className="font-display text-7xl font-bold md:text-9xl">404</p>
        <p className="mt-4 text-lg">This page doesn't exist or has moved.</p>
        <div className="mt-8"><Button href="/">Back to home</Button></div>
      </div>
    </section>
  );
}
