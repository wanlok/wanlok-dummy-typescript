import { saveExchangeRateToJson } from "./utils/saveExchangeRateToJson";

const directoryPath = "/Users/wanlok/Files/Projects/a";

const tasks: { name: string; run: () => Promise<void> }[] = [
  {
    name: "AUD to HKD",
    run: () => saveExchangeRateToJson("AUD", "HKD", `${directoryPath}/aud_to_hkd.json`)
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
