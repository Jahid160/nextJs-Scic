import Footer from '@/components/Footer/Footer';
import Navbar from '@/components/Header/Navbar';
import React from 'react';

const layout = ({children}) => {
    return (
      <div className="max-w-7xl mx-auto">
        <Navbar />
        <main className="grow mt-16">{children}</main>
        <Footer />
      </div>
    );
};

export default layout;