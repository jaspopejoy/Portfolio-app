import { Outlet } from "react-router";
import Sidebar from "../components/Sidebar";

function PortfolioLayout() {
  return (
    <div className="portfolio-layout">
      <Sidebar />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default PortfolioLayout;
