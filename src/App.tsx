import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LangProvider } from '@/context/LangContext';
import { Navbar, Footer, FloatingBookButton, BookingModal } from '@/components/Layout';
import Home from '@/pages/Home';
import Rooms from '@/pages/Rooms';
import RoomDetail from '@/pages/RoomDetail';
import Menu from '@/pages/Menu';
import Gallery from '@/pages/Gallery';
import About from '@/pages/About';
import Nearby from '@/pages/Nearby';
import Admin from '@/pages/Admin';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
  

function SiteLayout() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [chromeVisible, setChromeVisible] = useState(true);
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  const isHome = location.pathname === '/';
  const isRoomDetail = /^\/rooms\/[^/]+$/.test(location.pathname);
  const hasHeroChrome = isHome || isRoomDetail;

  useEffect(() => {
    if (!hasHeroChrome) {
      setChromeVisible(true);
      return;
    }

    setChromeVisible(false);

    const hero = document.querySelector('.hero, .room-hero') as HTMLElement | null;
    if (!hero) return;

    const onScroll = () => {
      // hero.getBoundingClientRect().bottom hits 0 exactly when the hero's
      // bottom edge reaches the top of the screen — i.e. the next section
      // is just touching the top of the viewport.
      setChromeVisible(hero.getBoundingClientRect().bottom <= 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, [hasHeroChrome, location.pathname]);

  if (isAdmin) {
    return (
      <Routes>
        <Route path="/admin" element={<Admin />} />
      </Routes>
    );
  }

  return (
    <>
      <Navbar
        onBook={() => setBookingOpen(true)}
        chromeVisible={chromeVisible || !hasHeroChrome}
      />

      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home onBook={() => setBookingOpen(true)} />} />
        <Route path="/rooms" element={<Rooms onBook={() => setBookingOpen(true)} />} />
        <Route path="/rooms/:id" element={<RoomDetail onBook={() => setBookingOpen(true)} />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/about" element={<About />} />
        <Route path="/nearby" element={<Nearby />} />
      </Routes>

      <Footer onBook={() => setBookingOpen(true)} />

      <FloatingBookButton
        onBook={() => setBookingOpen(true)}
        visible={chromeVisible || !hasHeroChrome}
      />

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </>
  );
}


function App() {
  return (
    <LangProvider>
      <BrowserRouter>
        <SiteLayout />
      </BrowserRouter>
    </LangProvider>
  );
}

export default App;
