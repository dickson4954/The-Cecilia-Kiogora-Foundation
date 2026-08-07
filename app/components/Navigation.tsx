'use client';

import { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Menu from './Menu';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  // Ensure menu is closed on mount/refresh
  useEffect(() => {
    setIsOpen(false);
  }, []);

  return (
    <>
      <Navbar isOpen={isOpen} setIsOpen={setIsOpen} />
      <Menu isOpen={isOpen} setIsOpen={setIsOpen} />
    </>
  );
}
