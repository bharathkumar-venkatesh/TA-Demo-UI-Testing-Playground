import { join } from 'node:path';
import { expect, step, test } from '../fixtures/test-fixtures';

const fileName = 'sample-upload.txt';
const filePath = join(__dirname, '..', 'test-data', fileName);

test.describe('File Upload', () => {
  test.beforeEach(async ({ fileUploadPage }) => {
    await step('Open the File Upload page', () => fileUploadPage.open());
  });

  test('File Should Be Uploaded With The Browse Button', async ({ fileUploadPage }) => {
    await step(`Click the Browse files button and choose ${fileName}`, () =>
      fileUploadPage.browseForFile(filePath));

    await step(`Verify that ${fileName} is listed`, () =>
      expect(fileUploadPage.uploadedFileNames).toHaveText([fileName]));

    await step('Verify that 1 file is selected', () =>
      expect(fileUploadPage.successMessage).toHaveText('1 file(s) selected'));
  });

  test('File Should Be Uploaded With Drag And Drop', async ({ fileUploadPage }) => {
    await step(`Drag ${fileName} and drop it on the upload area`, () =>
      fileUploadPage.dragAndDropFile(filePath));

    await step(`Verify that ${fileName} is listed`, () =>
      expect(fileUploadPage.uploadedFileNames).toHaveText([fileName]));

    await step('Verify that 1 file is selected', () =>
      expect(fileUploadPage.successMessage).toHaveText('1 file(s) selected'));
  });
});
