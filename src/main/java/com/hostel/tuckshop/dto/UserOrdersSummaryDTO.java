package com.hostel.tuckshop.dto;

public class UserOrdersSummaryDTO {
    private String userName;
    private int totalOrders;
    private double totalRevenue;

    public UserOrdersSummaryDTO(String userName, int totalOrders, double totalRevenue) {
        this.userName = userName;
        this.totalOrders = totalOrders;
        this.totalRevenue = totalRevenue;
    }

    public String getUserName() {
        return userName;
    }

    public void setUserName(String userName) {
        this.userName = userName;
    }

    public int getTotalOrders() {
        return totalOrders;
    }

    public void setTotalOrders(int totalOrders) {
        this.totalOrders = totalOrders;
    }

    public double getTotalRevenue() {
        return totalRevenue;
    }

    public void setTotalRevenue(double totalRevenue) {
        this.totalRevenue = totalRevenue;
    }
}
