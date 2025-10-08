package com.hostel.tuckshop.dto;

public class RevenueSummaryDTO {
    private double totalRevenue;
    private int totalOrders;
    private double avgOrderValue;

    public RevenueSummaryDTO(double totalRevenue, int totalOrders, double avgOrderValue) {
        this.totalRevenue = totalRevenue;
        this.totalOrders = totalOrders;
        this.avgOrderValue = avgOrderValue;
    }

    public double getTotalRevenue() {
        return totalRevenue;
    }

    public void setTotalRevenue(double totalRevenue) {
        this.totalRevenue = totalRevenue;
    }

    public int getTotalOrders() {
        return totalOrders;
    }

    public void setTotalOrders(int totalOrders) {
        this.totalOrders = totalOrders;
    }

    public double getAvgOrderValue() {
        return avgOrderValue;
    }

    public void setAvgOrderValue(double avgOrderValue) {
        this.avgOrderValue = avgOrderValue;
    }
}
