package com.hostel.tuckshop.dto;

public class ItemSalesDTO {
    private String itemName;
    private int quantitySold;
    private double revenue;

    public ItemSalesDTO(String itemName, int quantitySold, double revenue) {
        this.itemName = itemName;
        this.quantitySold = quantitySold;
        this.revenue = revenue;
    }

    public ItemSalesDTO(String itemName, int quantitySold) {
        this.itemName = itemName;
        this.quantitySold = quantitySold;
        this.revenue = 0.0;
    }

    public String getItemName() {
        return itemName;
    }

    public void setItemName(String itemName) {
        this.itemName = itemName;
    }

    public int getQuantitySold() {
        return quantitySold;
    }

    public void setQuantitySold(int quantitySold) {
        this.quantitySold = quantitySold;
    }

    public double getRevenue() {
        return revenue;
    }

    public void setRevenue(double revenue) {
        this.revenue = revenue;
    }
}
