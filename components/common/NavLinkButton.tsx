import React from 'react';
// FIX: Use namespace import for react-router-dom to handle potential module resolution issues.
import * as ReactRouterDOM from 'react-router-dom';

const { Link } = ReactRouterDOM;

interface NavLinkButtonProps {
  to: string;
  label: string;
  icon: React.ReactNode;
}

const NavLinkButton: React.FC<NavLinkButtonProps> = ({ to, label, icon }) => {
  return (
    <Link
      to={to}
      className="group flex items-center justify-center w-full px-6 py-4 text-lg font-medium text-white bg-white/5 border border-white/20 rounded-lg backdrop-blur-md hover:bg-white/10 hover:border-white/40 transition-all duration-300 ease-in-out transform hover:-translate-y-1 hover:shadow-cyan-500/20 shadow-lg"
    >
      <span className="mr-3 text-cyan-300 group-hover:text-cyan-200 transition-colors duration-300">
        {icon}
      </span>
      {label}
    </Link>
  );
};

export default NavLinkButton;
