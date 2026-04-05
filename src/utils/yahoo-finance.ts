const YAHOO_API = "https://query1.finance.yahoo.com";
const CRUMB_REQUEST_URL = "https://query2.finance.yahoo.com/v1/test/getcrumb";
const USER_AGENT = "Mozilla/5.0";

export async function getQuote(symbol: string) {
  const auth = await getYahooCrumbWithA3Cookie();
  if (!auth) {
    console.error(`[Yahoo] Failed to get quote for ${symbol}: auth is null`);
    return null;
  }

  const url = `${YAHOO_API}/v7/finance/quote?symbols=${encodeURIComponent(symbol)}&crumb=${encodeURIComponent(auth.crumb)}`;
  const headers = new Headers();
  headers.append("User-Agent", USER_AGENT);
  headers.append("Cookie", auth.cookie);

  const fetchResponse = await fetch(url, {
    headers: headers,
  });

  if (!fetchResponse.ok) {
    console.error(
      "[Yahoo] Failed to get quote for ${symbol}:",
      fetchResponse.status,
    );
    return null;
  }

  const data = await fetchResponse.json();
  return data?.quoteResponse?.result?.[0];
}

// https://github.com/KoNananachan/Neuberg/blob/main/server/src/services/stocks/yahoo-finance.ts#L290
// https://stackoverflow.com/questions/76065035/how-to-translate-a-yahoo-finance-api-patch-written-in-python-to-r
// https://stackoverflow.com/q/68657671
export async function getYahooCrumbWithA3Cookie() {
  const a3Cookie = await extractA3CookieFromFCResponse();
  if (!a3Cookie) return null;

  const headers = new Headers();
  headers.append("Cookie", a3Cookie);
  headers.append("User-Agent", USER_AGENT);

  const crumbResponse = await fetch(CRUMB_REQUEST_URL, {
    headers: headers,
  });

  if (!crumbResponse.ok) return null;
  const crumb = await crumbResponse.text();
  if (!crumb || crumb.length > 50) return null;

  return { crumb, cookie: a3Cookie };
}

export async function extractA3CookieFromFCResponse() {
  const fcResponse = await fetchYahooFC();
  const sessionResponseCookies = fcResponse?.headers?.getSetCookie() ?? [];

  const a3Cookie = sessionResponseCookies
    .map((c) => c.split(";")[0])
    .find((c) => c.startsWith("A3="));

  return a3Cookie ? a3Cookie : null;
}

export async function fetchYahooFC() {
  let fetchResponse: Response;

  try {
    fetchResponse = await fetch("https://fc.yahoo.com", {
      headers: {
        "User-Agent": USER_AGENT,
      },
      redirect: "manual",
    });
  } catch (err) {
    console.error(
      "[Yahoo] Failed to get crumb:",
      err instanceof Error ? err.message : err,
    );
    return null;
  }

  return fetchResponse;
}
