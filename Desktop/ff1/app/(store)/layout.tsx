import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/homepage/Footer";
import CompareModal from "@/components/diamonds/CompareModal";
import FloatingActions from "@/components/layout/FloatingActions";
import { fetchNavigation } from "@/lib/fetchCms";
import PageTransition from "@/components/layout/PageTransition";
import ScrollToTop from "@/components/layout/ScrollToTop";

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const navData = await fetchNavigation();

  return (
    <>
      <ScrollToTop />
      <div className="sticky-header-container">
        <AnnouncementBar messages={navData.announcementMessages} />
        <Navbar navLinks={navData.links} logoSrc={navData.logo} />
      </div>
      <main>
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
      <CompareModal />
      <FloatingActions />
    </>
  );
}
