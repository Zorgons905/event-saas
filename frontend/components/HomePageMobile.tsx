import { Plus } from "lucide-react";
import ImportantOrders from "./ImportantOrders";
import NewsPromo from "./NewsPromo";
import QuickAccessTools from "./QuickAccessTools";
import ReviewPosts from "./ReviewPosts";
import ServiceCategories from "./ServiceCategories";
import TopHeader from "./TopHeader";
import { Button } from "./ui/button";

export default function HomePageMobile() {
  return (
    <main className="page-shell" id="home">
      <a className="skip-link" href="#main-content">Lewati ke konten utama</a>
      <div className="top-area">
        <TopHeader />
      </div>

      <h1 className="sr-only">Dashboard Event SaaS</h1>
      <div className="dashboard-grid" id="main-content">
        <div className="left-column panel">
          <NewsPromo />
          <ServiceCategories />
          <QuickAccessTools />
          <ReviewPosts />
        </div>
        <ImportantOrders />
      </div>
      <Button className="create-button" type="button" aria-label="Buat baru">
        <Plus aria-hidden="true" />
      </Button>
    </main>
  );
}