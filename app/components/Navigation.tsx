'use client';

import { useState } from 'react';
import Navbar from './Navbar';
import Menu from './Menu';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Navbar isOpen={isOpen} setIsOpen={setIsOpen} />
      <Menu isOpen={isOpen} setIsOpen={setIsOpen} />
    </>
  );
}
