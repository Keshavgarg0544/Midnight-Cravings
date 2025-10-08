package com.hostel.tuckshop.dto;

import java.util.List;

public class DashboardDTO {
    private RevenueSummaryDTO revenueSummary;
    private List<ItemSalesDTO> itemSales;
    private List<UserOrdersSummaryDTO> userOrdersSummary;

    public DashboardDTO(RevenueSummaryDTO revenueSummary,
            List<ItemSalesDTO> itemSales,
            List<UserOrdersSummaryDTO> userOrdersSummary) {
        this.revenueSummary = revenueSummary;
        this.itemSales = itemSales;
        this.userOrdersSummary = userOrdersSummary;
    }

    public RevenueSummaryDTO getRevenueSummary() {
        return revenueSummary;
    }

    public void setRevenueSummary(RevenueSummaryDTO revenueSummary) {
        this.revenueSummary = revenueSummary;
    }

    public List<ItemSalesDTO> getItemSales() {
        return itemSales;
    }

    public void setItemSales(List<ItemSalesDTO> itemSales) {
        this.itemSales = itemSales;
    }

    public List<UserOrdersSummaryDTO> getUserOrdersSummary() {
        return userOrdersSummary;
    }

    public void setUserOrdersSummary(List<UserOrdersSummaryDTO> userOrdersSummary) {
        this.userOrdersSummary = userOrdersSummary;
    }
}
