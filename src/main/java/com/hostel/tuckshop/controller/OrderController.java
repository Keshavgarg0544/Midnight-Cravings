package com.hostel.tuckshop.controller;

import com.hostel.tuckshop.dto.OrderDTO;
import com.hostel.tuckshop.dto.OrderItemDTO;
import com.hostel.tuckshop.dto.OrderRequest;
import com.hostel.tuckshop.exception.InsufficientStockException;
import com.hostel.tuckshop.exception.InvalidOrderException;
import com.hostel.tuckshop.exception.ResourceNotFoundException;
import com.hostel.tuckshop.model.Item;
import com.hostel.tuckshop.model.Order;
import com.hostel.tuckshop.model.OrderItem;
import com.hostel.tuckshop.model.User;
import com.hostel.tuckshop.repository.ItemRepository;
import com.hostel.tuckshop.repository.OrderRepository;
import com.hostel.tuckshop.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ItemRepository itemRepository;

    @PostMapping
    @Transactional
    public ResponseEntity<OrderDTO> createOrder(@RequestBody OrderRequest orderRequest) {
        User user = userRepository.findById(orderRequest.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        List<OrderItem> orderItems = new ArrayList<>();
        double total = 0;

        for (OrderRequest.ItemRequest ir : orderRequest.getItems()) {
            Item item = itemRepository.findById(ir.getItemId())
                    .orElseThrow(() -> new ResourceNotFoundException("Item not found with id " + ir.getItemId()));

            if (ir.getQuantity() <= 0)
                continue;

            if (item.getQuantity() < ir.getQuantity()) {
                throw new InsufficientStockException("Insufficient stock for item: " + item.getName());
            }

            item.setQuantity(item.getQuantity() - ir.getQuantity());
            itemRepository.save(item);

            OrderItem orderItem = new OrderItem();
            orderItem.setItem(item);
            orderItem.setQuantity(ir.getQuantity());
            orderItem.setPrice(item.getPrice());
            orderItems.add(orderItem);

            total += item.getPrice() * ir.getQuantity();
        }

        if (orderItems.isEmpty()) {
            throw new InvalidOrderException("Cannot create order with zero valid items");
        }

        Order order = new Order();
        order.setUser(user);
        order.setTotalPrice(total);
        order.setOrderItems(orderItems);

        for (OrderItem oi : orderItems) {
            oi.setOrder(order);
        }

        Order savedOrder = orderRepository.save(order);
        return ResponseEntity.ok(toDTO(savedOrder));
    }

    @GetMapping
    public List<OrderDTO> getAllOrders() {
        return orderRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<OrderDTO> getOrderById(@PathVariable Long id) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));
        return ResponseEntity.ok(toDTO(order));
    }

    @GetMapping("/user/{userId}")
    public List<OrderDTO> getOrdersByUser(@PathVariable Long userId) {
        return orderRepository.findByUserId(userId).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteOrder(@PathVariable Long id) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));
        orderRepository.delete(order);
        return ResponseEntity.noContent().build();
    }

    private OrderDTO toDTO(Order order) {
        List<OrderItemDTO> items = order.getOrderItems().stream()
                .map(oi -> new OrderItemDTO(
                        oi.getItem().getName(),
                        oi.getQuantity(),
                        oi.getPrice()))
                .collect(Collectors.toList());

        return new OrderDTO(
                order.getId(),
                order.getUser().getName(),
                order.getTotalPrice(),
                order.getCreatedAt(),
                items);
    }
}
