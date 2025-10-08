package com.hostel.tuckshop.controller;

import com.hostel.tuckshop.dto.DashboardDTO;
import com.hostel.tuckshop.dto.ItemSalesDTO;
import com.hostel.tuckshop.dto.RevenueSummaryDTO;
import com.hostel.tuckshop.dto.UserOrdersSummaryDTO;
import com.hostel.tuckshop.model.Order;
import com.hostel.tuckshop.model.OrderItem;
import com.hostel.tuckshop.repository.OrderRepository;
import com.hostel.tuckshop.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/reports")
public class ReportController {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/total-sales")
    public Map<String, Double> getTotalSales() {
        double totalSales = orderRepository.findAll().stream()
                .mapToDouble(Order::getTotalPrice)
                .sum();
        return Collections.singletonMap("totalSales", totalSales);
    }

    @GetMapping("/sales-by-item")
    public List<ItemSalesDTO> getSalesByItem() {
        Map<Long, ItemSalesDTO> salesMap = new HashMap<>();
        orderRepository.findAll().forEach(order -> {
            for (OrderItem oi : order.getOrderItems()) {
                salesMap.compute(oi.getItem().getId(), (id, dto) -> {
                    if (dto == null) {
                        return new ItemSalesDTO(oi.getItem().getName(), oi.getQuantity(),
                                oi.getQuantity() * oi.getPrice());
                    } else {
                        dto.setQuantitySold(dto.getQuantitySold() + oi.getQuantity());
                        dto.setRevenue(dto.getRevenue() + oi.getQuantity() * oi.getPrice());
                        return dto;
                    }
                });
            }
        });
        return new ArrayList<>(salesMap.values());
    }

    @GetMapping("/orders-by-user/{userId}")
    public List<Order> getOrdersByUser(@PathVariable Long userId) {
        userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return orderRepository.findAll().stream()
                .filter(order -> order.getUser().getId().equals(userId))
                .collect(Collectors.toList());
    }

    @GetMapping("/orders-by-date")
    public List<Order> getOrdersByDate(
            @RequestParam("startDate") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam("endDate") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate) {
        return orderRepository.findAll().stream()
                .filter(order -> !order.getCreatedAt().isBefore(startDate) && !order.getCreatedAt().isAfter(endDate))
                .collect(Collectors.toList());
    }

    @GetMapping("/revenue-summary")
    public Map<String, Object> getRevenueSummary() {
        List<Order> orders = orderRepository.findAll();
        double totalRevenue = orders.stream().mapToDouble(Order::getTotalPrice).sum();
        int totalOrders = orders.size();
        double avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

        Map<String, Object> summary = new HashMap<>();
        summary.put("totalRevenue", totalRevenue);
        summary.put("totalOrders", totalOrders);
        summary.put("avgOrderValue", avgOrderValue);

        return summary;
    }

    @GetMapping("/item-sales-chart")
    public List<ItemSalesDTO> getItemSalesChart() {
        Map<String, Integer> salesMap = new HashMap<>();
        orderRepository.findAll().forEach(order -> {
            order.getOrderItems().forEach(oi -> {
                salesMap.put(oi.getItem().getName(),
                        salesMap.getOrDefault(oi.getItem().getName(), 0) + oi.getQuantity());
            });
        });

        List<ItemSalesDTO> chartData = new ArrayList<>();
        salesMap.forEach((itemName, qty) -> chartData.add(new ItemSalesDTO(itemName, qty, 0)));
        return chartData;
    }

    @GetMapping("/user-orders-summary")
    public List<UserOrdersSummaryDTO> getUserOrdersSummary() {
        Map<String, UserOrdersSummaryDTO> summaryMap = new HashMap<>();
        orderRepository.findAll().forEach(order -> {
            String userName = order.getUser().getName();
            summaryMap.compute(userName, (name, dto) -> {
                if (dto == null) {
                    return new UserOrdersSummaryDTO(userName, 1, order.getTotalPrice());
                } else {
                    dto.setTotalOrders(dto.getTotalOrders() + 1);
                    dto.setTotalRevenue(dto.getTotalRevenue() + order.getTotalPrice());
                    return dto;
                }
            });
        });
        return new ArrayList<>(summaryMap.values());
    }
    @GetMapping("/dashboard")
public DashboardDTO getDashboard() {
   
    List<Order> orders = orderRepository.findAll();
    double totalRevenue = orders.stream().mapToDouble(Order::getTotalPrice).sum();
    int totalOrders = orders.size();
    double avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    RevenueSummaryDTO revenueSummary = new RevenueSummaryDTO(totalRevenue, totalOrders, avgOrderValue);

    Map<String, Integer> salesMap = new HashMap<>();
    orders.forEach(order ->
            order.getOrderItems().forEach(oi ->
                    salesMap.put(oi.getItem().getName(),
                            salesMap.getOrDefault(oi.getItem().getName(), 0) + oi.getQuantity())
            )
    );
    List<ItemSalesDTO> itemSales = salesMap.entrySet().stream()
            .map(e -> new ItemSalesDTO(e.getKey(), e.getValue()))
            .collect(Collectors.toList());

 
    Map<String, UserOrdersSummaryDTO> summaryMap = new HashMap<>();
    orders.forEach(order -> {
        String userName = order.getUser().getName();
        summaryMap.putIfAbsent(userName, new UserOrdersSummaryDTO(userName, 0, 0.0));
        UserOrdersSummaryDTO dto = summaryMap.get(userName);
        dto.setTotalOrders(dto.getTotalOrders() + 1);
        dto.setTotalRevenue(dto.getTotalRevenue() + order.getTotalPrice());
    });
    List<UserOrdersSummaryDTO> userOrdersSummary = new ArrayList<>(summaryMap.values());

    return new DashboardDTO(revenueSummary, itemSales, userOrdersSummary);
}

}
