type RateLimit = {
  // Define rate limit fields based on ENUM definitions (if available)
};

type ExchangeFilter = {
  // Define exchange filter fields based on Filters section (if available)
};

export type Symbol = {
  symbol: string;
  status: string;
  baseAsset: string;
  baseAssetPrecision: number;
  quoteAsset: string;
  quotePrecision: number; // Note: This field will be removed in future API versions
  quoteAssetPrecision: number;
  baseCommissionPrecision: number;
  quoteCommissionPrecision: number;
  orderTypes: string[];
  icebergAllowed: boolean;
  ocoAllowed: boolean;
  otoAllowed: boolean;
  quoteOrderQtyMarketAllowed: boolean;
  allowTrailingStop: boolean;
  cancelReplaceAllowed: boolean;
  isSpotTradingAllowed: boolean;
  isMarginTradingAllowed: boolean;
  filters: ExchangeFilter[];
  permissions: string[];
  permissionSets: string[][];
  defaultSelfTradePreventionMode: string;
  allowedSelfTradePreventionModes: string[];
};

type Sor = {
  baseAsset: string;
  symbols: string[];
};

export type ExchangeInfoResp = {
  timezone: string;
  serverTime: number;
  rateLimits: RateLimit[];
  exchangeFilters: ExchangeFilter[];
  symbols: Symbol[];
  sors?: Sor[]; // Optional field
};

export type SymbolPriceTickerResp = Array<SymbolPriceTicker>;

type SymbolPriceTicker = {
  symbol: string;
  price: number;
};

export enum SYMBOL_STATUS {
  TRADING = 'TRADING',
  BREAK = 'BREAK',
}

export const SYMBOL_STATUS_OPTIONS = [
  { label: 'Trading', value: SYMBOL_STATUS.TRADING },
  { label: 'Break', value: SYMBOL_STATUS.BREAK },
  { label: 'All', value: null },
];

export enum BINANCE_TIME_INTERVAL {
  ONE_DAY = '1d',
  THREE_DAY = '3d',
  ONE_WEEK = '1w',
  ONE_MONTH = '1M',
}

export const BINANCE_TIME_OPTIONS = [
  { label: '1 day', value: BINANCE_TIME_INTERVAL.ONE_DAY },
  { label: '3 days', value: BINANCE_TIME_INTERVAL.THREE_DAY },
  { label: '1 week', value: BINANCE_TIME_INTERVAL.ONE_WEEK },
  { label: '1 month', value: BINANCE_TIME_INTERVAL.ONE_MONTH },
];
