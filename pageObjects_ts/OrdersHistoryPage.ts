import {test, expect, Page, Locator} from '@playwright/test'
export class OrdersHistoryPage
{
    page: Page;
    rows: Locator;
    orderIdDetails: Locator;

    constructor(page: Page)
    {
        this.page = page;
        this.rows = page.locator("tbody tr");
        this.orderIdDetails = page.locator(".col-text");
    }

    async searchOrderAndSelect(orderId: any)
    {
        await this.rows.first().waitFor();
        const normalizedOrderId = orderId.replace(/\|/g, "").trim();
        const matchingRow = this.rows.filter({ hasText: normalizedOrderId });
        await matchingRow.getByRole("button").first().click();
    }

    async getOrderId()
    {
        return this.orderIdDetails.innerText();
    }
}

module.exports = {OrdersHistoryPage};
