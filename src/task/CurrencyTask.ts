import { getExchangeRate } from "../utils/getExchangeRate";
import { getJson } from "../utils/getJson";

const getExchangeRate2 = async (from: string, to: string) => {
  let exchangeRate: number | null = null;
  const urlString = `https://hexarate.paikama.co/api/rates/${from}/${to}/latest`;
  try {
    const json = (await getJson(urlString)) as {
      data: {
        mid: number;
      };
    };
    exchangeRate = json.data.mid;
  } catch (e) {
    console.log(e);
  }
  return exchangeRate;
};

export const currencyTask = {
  getExchangeRates: async (inputs: string[]) => {
    const [, from, to] = inputs.map((input) => input.toUpperCase());
    const exchangeRates = await Promise.all([getExchangeRate(from, to), getExchangeRate2(from, to)]);
    for (const exchangeRate of exchangeRates) {
      console.log(exchangeRate);
    }
  }
};
