import { expect, step, test } from '../fixtures/test-fixtures';

test.describe('Dynamic Table', () => {
  test('Chrome Cpu Value Should Match The Yellow Label', async ({ dynamicTablePage }) => {
    await step('Open the Dynamic Table page', () => dynamicTablePage.open());

    const cpuValue = await step('Read the CPU value of the Chrome process', () =>
      dynamicTablePage.getCellValue('Chrome', 'CPU'));

    await step(`Verify that the yellow label shows ${cpuValue}`, () =>
      expect(dynamicTablePage.chromeCpuLabel).toHaveText(`Chrome CPU: ${cpuValue}`));
  });
});
