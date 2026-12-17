import { test } from '@playwright/test';

/** Logs a step to the console, shows it in the HTML report and then runs it. */
export async function step<T>(description: string, action: () => T | Promise<T>): Promise<T> {
  return test.step(description, async () => {
    console.log(`[${test.info().title}] STEP: ${description}`);
    return action();
  });
}
