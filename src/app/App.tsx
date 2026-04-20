import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { CodeExample } from "./components/CodeExample";
import { Stats } from "./components/Stats";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="size-full">
      <Hero />
      <Features />
      <CodeExample />
      <Stats />
      <CTA />
      <Footer />
    </div>
  );
}