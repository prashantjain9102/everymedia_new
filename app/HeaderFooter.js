'use client';

import { useRef, useState } from 'react';
import Nav from '../components/Nav';
import MobileMenu from '../components/MobileMenu';
import Footer from '../components/Footer';

export default function HeaderFooter({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  return (
    <>
      <Nav onHamburgerClick={() => setMenuOpen(true)} navRef={navRef} />
      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      {children}
      <Footer />
    </>
  );
}