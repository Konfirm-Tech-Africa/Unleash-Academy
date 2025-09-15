import React from 'react';
import { Button } from '../common/Button';

// Simple header component with back button and title
export default function Header() {
  return (
    <header className="flex items-center justify-between bg-white p-4 pb-3">
        <Button />
      <button className="flex size-10 items-center justify-center rounded-full hover:bg-gray-100">
        <span className="material-symbols-outlined text-gray-700">arrow_back</span>
      </button>
      <h1 className="text-lg font-semibold">Add Funds</h1>
      <div className="w-10"></div>
    </header>
  );
}