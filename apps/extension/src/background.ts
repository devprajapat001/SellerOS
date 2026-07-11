chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'TRANSMIT_METRICS') {
    const targetEndpoint = 'http://localhost:3000/api/sync/metrics';

    fetch(targetEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(message.payload)
    })
    .then(async (response) => {
      if (!response.ok) throw new Error(`Server execution fault: ${response.statusText}`);
      console.log('[SellerOS Network Dispatch Worker] Metric ingest payload executed successfully.');
    })
    .catch((err) => {
      console.error('[SellerOS Background Engine Connection Fault]', err);
    });

    return true; // Keeps async response channel operational
  }
});
