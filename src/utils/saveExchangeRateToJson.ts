import { formatDate } from "./formatDate";
import { getExchangeRate } from "./getExchangeRate";
import { getJsonFile } from "./getJsonFile";
import { writeJson } from "./writeJson";

export const saveExchangeRateToJson = async (from: string, to: string, filePath: string) => {
  let exchangeRates = await getJsonFile<Record<string, number>>(filePath);
  if (exchangeRates === null) {
    exchangeRates = {};
  }

  const key = formatDate(new Date());
  const exchangeRate = await getExchangeRate(from, to);
  if (exchangeRate === null) {
    throw new Error(`No exchange rate from ${from} to ${to}, nothing saved`);
  }

  exchangeRates[key] = exchangeRate;
  if (!(await writeJson(exchangeRates, filePath))) {
    throw new Error(`Could not write ${filePath}`);
  }
};
