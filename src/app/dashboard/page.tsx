import { getQuote } from "@/src/utils/yahoo-finance";
import { Fragment } from "react";
import { ArrowDownIcon, ArrowUpIcon } from "@phosphor-icons/react/ssr";

enum Currency {
  USD = "USD",
}

enum MarketState {
  CLOSED = "CLOSED",
  OPEN = "OPEN",
}

interface Quote {
  currency: Currency;
  regularMarketPrice: number;
  bid: number;
  ask: number;
  regularMarketDayHigh: number;
  regularMarketDayLow: number;
  symbol: string;
  displayName: string;
  shortName: string;
  longName: string;
  marketState: MarketState;
}

export default async function Dashboard() {
  // const aapl: Quote = (await getQuote("AAPL")) as Quote;
  const aapl: Quote = {
    language: "en-US",
    region: "US",
    quoteType: "EQUITY",
    typeDisp: "Equity",
    quoteSourceName: "Nasdaq Real Time Price",
    triggerable: true,
    customPriceAlertConfidence: "HIGH",
    currency: "USD" as Currency,
    marketState: "CLOSED" as MarketState,
    hasPrePostMarketData: true,
    firstTradeDateMilliseconds: 345479400000,
    priceHint: 2,
    postMarketChangePercent: -0.22272275,
    postMarketPrice: 255.35,
    postMarketChange: -0.56999207,
    regularMarketChange: 0.289993,
    regularMarketDayHigh: 256.13,
    regularMarketDayRange: "250.65 - 256.13",
    regularMarketDayLow: 250.65,
    regularMarketVolume: 26686584,
    regularMarketPreviousClose: 255.63,
    bid: 241.35,
    ask: 266.91,
    exchange: "NMS",
    messageBoardId: "finmb_24937",
    exchangeTimezoneName: "America/New_York",
    exchangeTimezoneShortName: "EDT",
    gmtOffSetMilliseconds: -14400000,
    market: "us_market",
    esgPopulated: false,
    regularMarketChangePercent: 0.113443,
    regularMarketPrice: 255.92,
    shortName: "Apple Inc.",
    longName: "Apple Inc.",
    corporateActions: [],
    postMarketTime: 1775174383,
    regularMarketTime: 1775160000,
    bidSize: 1,
    askSize: 1,
    fullExchangeName: "NasdaqGS",
    financialCurrency: "USD",
    regularMarketOpen: 254.14,
    averageDailyVolume3Month: 47817008,
    averageDailyVolume10Day: 45259600,
    fiftyTwoWeekLowChange: 86.70999,
    fiftyTwoWeekLowChangePercent: 0.5124401,
    fiftyTwoWeekRange: "169.21 - 288.62",
    fiftyTwoWeekHighChange: -32.699997,
    fiftyTwoWeekHighChangePercent: -0.11329775,
    fiftyTwoWeekLow: 169.21,
    fiftyTwoWeekHigh: 288.62,
    fiftyTwoWeekChangePercent: 41.03384,
    dividendDate: 1770854400,
    earningsTimestamp: 1777579200,
    earningsTimestampStart: 1777579200,
    earningsTimestampEnd: 1777579200,
    earningsCallTimestampStart: 1777582800,
    earningsCallTimestampEnd: 1777582800,
    isEarningsDateEstimate: false,
    trailingAnnualDividendRate: 1.03,
    trailingPE: 32.35398,
    dividendRate: 1.04,
    trailingAnnualDividendYield: 0.004029261,
    dividendYield: 0.41,
    epsTrailingTwelveMonths: 7.91,
    epsForward: 9.31526,
    epsCurrentYear: 8.50708,
    priceEpsCurrentYear: 30.083178,
    sharesOutstanding: 14681140000,
    bookValue: 5.998,
    fiftyDayAverage: 260.363,
    fiftyDayAverageChange: -4.4430084,
    fiftyDayAverageChangePercent: -0.017064668,
    twoHundredDayAverage: 249.1484,
    twoHundredDayAverageChange: 6.771591,
    twoHundredDayAverageChangePercent: 0.027178947,
    marketCap: 3761492983808,
    forwardPE: 27.4732,
    priceToBook: 42.667553,
    sourceInterval: 15,
    exchangeDataDelayedBy: 0,
    averageAnalystRating: "1.9 - Buy",
    tradeable: false,
    cryptoTradeable: false,
    displayName: "Apple",
    symbol: "AAPL",
  } as Quote;

  return (
    <div className="flex flex-col ">
      <div className="flex gap-2 items-baseline">
        <p className="font-sans text-2xl">{aapl.longName}</p>
        <p className="font-mono font-semibold text-sm text-zinc-400">
          {aapl.symbol}
        </p>
      </div>
      <div className="flex items-baseline gap-4 font-mono">
        <p className="text-xl">{aapl.regularMarketPrice}</p>
        <div className="flex gap-1">
          <div className="flex items-center">
            <ArrowUpIcon />
            <p>{aapl.regularMarketDayHigh}</p>
          </div>
          <div className="flex items-center">
            <ArrowDownIcon />
            <p>{aapl.regularMarketDayLow}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
