class OrdersHistoryPage
{
    constructor(page)
    {
        this.page = page;
        this.rows = page.locator("tbody tr");
        this.orderIdDetails = page.locator(".col-text");
    }

    async searchOrderAndSelect(orderId)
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
