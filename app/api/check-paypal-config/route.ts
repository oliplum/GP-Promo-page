import { NextResponse } from 'next/server';

export async function GET() {
  const PAYPAL_API = process.env.PAYPAL_API_URL || 'https://api-m.sandbox.paypal.com';
  const PAYPAL_CLIENT_ID = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
  const PAYPAL_CLIENT_SECRET = process.env.PAYPAL_CLIENT_SECRET;

  const config: any = {
    paypalApiUrl: PAYPAL_API,
    hasClientId: !!PAYPAL_CLIENT_ID,
    hasClientSecret: !!PAYPAL_CLIENT_SECRET,
    clientIdLength: PAYPAL_CLIENT_ID?.length || 0,
    clientSecretLength: PAYPAL_CLIENT_SECRET?.length || 0,
    timestamp: new Date().toISOString()
  };

  console.log('PayPal Configuration Check:', config);

  // Try to get access token if credentials exist
  if (PAYPAL_CLIENT_ID && PAYPAL_CLIENT_SECRET) {
    try {
      const auth = Buffer.from(`${PAYPAL_CLIENT_ID}:${PAYPAL_CLIENT_SECRET}`).toString('base64');
      
      const response = await fetch(`${PAYPAL_API}/v1/oauth2/token`, {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${auth}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: 'grant_type=client_credentials',
      });

      const data = await response.json();
      
      config.tokenApiStatus = response.status;
      config.tokenApiSuccess = response.ok;
      config.hasAccessToken = !!data.access_token;
      
      if (!response.ok) {
        config.tokenError = data.error || 'Unknown error';
        config.tokenErrorDescription = data.error_description;
      }
    } catch (error) {
      config.tokenTestError = error instanceof Error ? error.message : String(error);
    }
  }

  return NextResponse.json(config);
}
