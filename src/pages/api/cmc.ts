import { NextApiRequest, NextApiResponse } from 'next';

async function handler(req: NextApiRequest, res: NextApiResponse) {
  const apiKey = process.env.CMC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: 'CoinMarketCap API key is not configured.',
    });
  }

  const headers = new Headers();
  headers.append('X-CMC_PRO_API_KEY', apiKey);

  try {
    const response = await fetch(
      'https://pro-api.coinmarketcap.com/v1/cryptocurrency/quotes/latest?id=1,1839,1765,2010,52,1376,1697,2092,1027,2,1720,1808,2099,1320,2132',
      {
        headers,
      }
    );
    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json(data);
    }
    return res.json(data);
  } catch (error: any) {
    console.log('API call error:', error.message);
    return res.status(502).json({
      error: 'Unable to fetch CoinMarketCap data.',
    });
  }
}

export default handler;
