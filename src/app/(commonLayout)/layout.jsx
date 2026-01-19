import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Header/Navbar";

export default function HomeLayout({ children }) {
  return (
    <>
      <div className="max-w-7xl mx-auto">
        <Navbar />
        <main className="grow mt-16">{children}</main>
        <Footer />
      </div>
    </>
  );
}
