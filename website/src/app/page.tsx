import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Mission from "@/components/Mission";
import Approach from "@/components/Approach";
import Industries from "@/components/Industries";
import Method from "@/components/Method";
import Prospects from "@/components/Prospects";
import Deliverables from "@/components/Deliverables";
import Objectives from "@/components/Objectives";
import Footer from "@/components/Footer";

/**
 * DHLabs research overview landing page.
 */
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Mission />
        <Approach />
        <Industries />
        <Method />
        <Prospects />
        <Deliverables />
        <Objectives />
      </main>
      <Footer />
    </>
  );
}
