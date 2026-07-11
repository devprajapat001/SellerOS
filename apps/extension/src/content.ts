import { parseBusinessReportTable } from './utils/parser';

console.log('[SellerOS Injection Tool] Active inside context.');

function extractAndTransmitData() {
  try {
    const scrapedData = parseBusinessReportTable();
    if (scrapedData.length === 0) return;

    // Dispatch parsed structure directly to structural runtime listener
    chrome.runtime.sendMessage({
      action: 'TRANSMIT_METRICS',
      payload: {
        sellerId: document.cookie.match(/session-id=([^;]+)/)?.[1] || 'UNKNOWN_SELLER',
        marketplaceId: 'A21TJRUUN4KGV', // Standard Default Amazon India Marketplace ID anchor
        timestamp: new Date().toISOString(),
        metrics: scrapedData
      }
    });
  } catch (error) {
    console.error('[SellerOS Ingestion Error]', error);
  }
}

// Instantiate validation observation parameters
setTimeout(extractAndTransmitData, 5000);
