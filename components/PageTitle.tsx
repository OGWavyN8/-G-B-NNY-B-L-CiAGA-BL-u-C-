
import React from 'react';

interface PageTitleProps {
  title: string;
  subtitle: string;
}

const PageTitle: React.FC<PageTitleProps> = ({ title, subtitle }) => {
  return (
    <div className="text-center mb-12">
      <h1 className="text-4xl md:text-5xl font-bold font-display tracking-wider uppercase text-white">{title}</h1>
      <p className="text-lg text-brand-cyan mt-2">{subtitle}</p>
    </div>
  );
};

export default PageTitle;
