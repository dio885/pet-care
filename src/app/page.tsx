import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Store from "@/components/Store";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Steps from "@/components/Steps";
import About from "@/components/About";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Store />
        <Services />
        <Pricing />
        <Steps />
        <About />
        <Reviews />
      </main>
      <Footer />
    </>
  );
}
