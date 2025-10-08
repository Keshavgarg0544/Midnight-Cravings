package com.hostel.tuckshop.config;
import com.hostel.tuckshop.model.Item;
import com.hostel.tuckshop.model.User;
import com.hostel.tuckshop.repository.ItemRepository;
import com.hostel.tuckshop.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
@Component
public class DataLoader implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ItemRepository itemRepository;

    public DataLoader(UserRepository userRepository, ItemRepository itemRepository) {
        this.userRepository = userRepository;
        this.itemRepository = itemRepository;
    }
    @Override
    public void run(String... args) {
        if (userRepository.count() == 0) {
            User admin = new User();
            admin.setName("Admin");
            admin.setEmail("admin@tuckshop.com");
            admin.setPassword("admin123"); 
            admin.setRole("ADMIN");
            userRepository.save(admin);
        }

        if (itemRepository.count() == 0) {
            itemRepository.save(new Item("Burger", 50.0, 10, "/images/burger.png"));
            itemRepository.save(new Item("Chips", 25.0, 20, "/images/chips.png"));
            itemRepository.save(new Item("Cold Drink", 30.0, 15, "/images/cold-drink.png"));
        }

    }
}
