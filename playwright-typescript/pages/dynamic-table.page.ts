import { BasePage } from './base.page';

export class DynamicTablePage extends BasePage {
  protected readonly path = '/dynamictable';

  readonly chromeCpuLabel = this.page.locator('.bg-warning');
  private readonly columnHeaders = this.page.getByRole('columnheader');
  private readonly rows = this.page.getByRole('row');

  /** Finds a cell by process and column name because rows and columns change position. */
  async getCellValue(processName: string, columnName: string): Promise<string> {
    const columnNames = await this.columnHeaders.allInnerTexts();
    const row = this.rows.filter({ has: this.page.getByRole('cell', { name: processName, exact: true }) });
    return row.getByRole('cell').nth(columnNames.indexOf(columnName)).innerText();
  }
}
