import React, { useState, useEffect } from 'react';
import '../styles/tailwind.css';

export default function Popup() {
  const [status, setStatus] = useState('Initializing...');

  useEffect(() => {
    // Check if we are on a valid Amazon Seller Central page
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const url = tabs[0]?.url || '';
      if (url.includes('sellercentral.amazon')) {
        setStatus('Ready to sync data');
      } else {
        setStatus('Navigate to Seller Central to begin');
      }
    });
  }, []);

  const triggerManualSync = () => {
    setStatus('Syncing...');
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]?.id) {
        // Ping the content script to scrape the page
        chrome.tabs.sendMessage(tabs[0].id, { action: 'MANUAL_SYNC' });
      }
    });
  };

  return (
    <div className="w-80 p-4 bg-slate-900 text-white font-sans">
      <h1 className="text-xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
        SellerOS AI
      </h1>
      <div className="bg-slate-800 rounded p-3 mb-4">
        <p className="text-sm text-slate-300">Status:</p>
        <p className={`text-md font-semibold ${status.includes('Ready') ? 'text-green-400' : 'text-yellow-400'}`}>
          {status}
        </p>
      </div>
      <button 
        onClick={triggerManualSync}
        disabled={!status.includes('Ready')}
        className="w-full py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed rounded font-medium transition-colors"
      >
        Force Data Sync
      </button>
    </div>
  );
}
