import { Outlet } from 'react-router-dom';
import Navbar from '../../organisms/Navbar/Navbar';
import './MainLayout.css';

const MainLayout = () => {
  return (
    <div className="layout">
      <Navbar />
      <main className="layout__content">
        <Outlet />
      </main>
      <footer className="layout__footer">
        <p>© 2026 SportCourt Booking System — UTS Pemrograman III (Webservice)</p>
      </footer>

      {/* Background animated orbs */}
      <div className="bg-orb bg-orb--1"></div>
      <div className="bg-orb bg-orb--2"></div>
      <div className="bg-orb bg-orb--3"></div>
    </div>
  );
};

export default MainLayout;
