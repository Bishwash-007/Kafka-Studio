import { Suspense } from "react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { NotFoundContent } from "@/components/site/NotFoundContent";

/** Unmatched URLs render outside the (site) group, so bring the site chrome along. */
export default function RootNotFound() {
  return (
    <>
      <Suspense fallback={null}>
        <SmoothScroll />
      </Suspense>
      <Header />
      <main id="main" className="relative">
        <NotFoundContent />
      </main>
      <Footer />
    </>
  );
}
