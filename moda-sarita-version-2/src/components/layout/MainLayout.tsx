import React from 'react';
import { NavbarV2 } from './Navbar';
import { FooterV2 } from './Footer';

interface MainLayoutV2Props {
  children: React.ReactNode;
}

export const MainLayoutV2: React.FC<MainLayoutV2Props> = ({ children }) => {
  return (
    <div className="main-layout-v2">
      <NavbarV2 />
      <main className="main-content-v2">
        {children}
      </main>
      <FooterV2 />
    </div>
  );
};