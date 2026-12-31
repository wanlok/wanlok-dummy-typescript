import { getDateSlotKey } from "./utils/getDateSlotKey";
import { getExchangeRate } from "./utils/getExchangeRate";
import { getJsonFile } from "./utils/getJsonFile";
import { writeJson } from "./utils/writeJson";

const currencyFilePath = "/Users/wanlok/Files/Projects/a/currency.json";

const tasks: { name: string; run: () => Promise<void> }[] = [
  {
    name: "AUD to HKD",
    run: async () => {
      let exchangeRates = await getJsonFile<Record<string, number>>(currencyFilePath);
      if (exchangeRates === null) {
        exchangeRates = {};
      }

      const key = getDateSlotKey(new Date());
      const exchangeRate = await getExchangeRate("AUD", "HKD");
      if (exchangeRate === null) {
        throw new Error("No exchange rate, nothing saved");
      }

      exchangeRates[key] = exchangeRate;
      if (!(await writeJson(exchangeRates, currencyFilePath))) {
        throw new Error(`Could not write ${currencyFilePath}`);
      }
      console.log(`${key} saved: ${exchangeRate}`);
    }
  }
];

const main = async () => {
  for (const task of tasks) {
    try {
      await task.run();
    } catch (e) {
      console.error(`Task "${task.name}" failed`, e);
      process.exitCode = 1;
    }
  }
};

main();
