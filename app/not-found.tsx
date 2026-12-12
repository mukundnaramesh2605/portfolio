import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="grid-12 pt-16 pb-32 lg:pt-28">
      <p className="label col-span-4 text-soft lg:col-span-3 lg:pt-3">404</p>
      <div className="col-span-4 mt-6 lg:col-span-9 lg:mt-0">
        <h1 className="font-display text-5xl leading-none font-semibold lg:text-7xl">This page does not exist.</h1>
        <p className="mt-8">
          <Link href="/" className="button-solid">
            Back to the home page
          </Link>
        </p>
      </div>
    </section>
  );
}
