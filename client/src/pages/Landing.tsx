import Navbar from "../components/Navbar";
import MainSection from "../components/MainSection";
import Footer from "../components/Footer";

export default function Landing() {
  return (
    <div className="min-h-screen">
      <Navbar to="admin" />

      <div className="flex min-h-[calc(100vh-88px)] flex-col">
        <MainSection />
        <Footer />
      </div>
    </div>
  );
}
