import { getJson } from "./getJson";

export const getExchangeRate = async (from: string, to: string) => {
  let exchangeRate: number | null = null;
  const urlString = `https://api.exchangerate-api.com/v4/latest/${from}?to=${to}`;
  try {
    const json = (await getJson(urlString)) as {
      rates: { [key: string]: number | undefined };
    };
    const rate = json.rates[to];
    if (rate === undefined) {
      throw new Error(`Exchange rate from ${from} to ${to} not found`);
    }
    exchangeRate = rate;
  } catch (e) {
    console.log(e);
  }
  return exchangeRate;
};
