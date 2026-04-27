-- ============================================================================
-- BagCycle: Sample Data for Testing and Presentation
-- ============================================================================

-- ============================================================================
-- INSERT: Users (2 Admins + 5 Customers)
-- ============================================================================
INSERT INTO users (full_name, email, password, contact_number, role, created_at, updated_at) VALUES
('Maria Santos', 'admin@bagcycle.com', '$2y$10$YourHashedPasswordHere1', '+63917123456', 'admin', NOW(), NOW()),
('Juan Dela Cruz', 'juan.admin@bagcycle.com', '$2y$10$YourHashedPasswordHere2', '+63918234567', 'admin', NOW(), NOW()),
('Ana Garcia', 'ana.garcia@email.com', '$2y$10$YourHashedPasswordHere3', '+63919345678', 'customer', NOW(), NOW()),
('Carlos Reyes', 'carlos.reyes@email.com', '$2y$10$YourHashedPasswordHere4', '+63920456789', 'customer', NOW(), NOW()),
('Rosa Mendoza', 'rosa.mendoza@email.com', '$2y$10$YourHashedPasswordHere5', '+63921567890', 'customer', NOW(), NOW()),
('Miguel Fernandez', 'miguel.fern@email.com', '$2y$10$YourHashedPasswordHere6', '+63922678901', 'customer', NOW(), NOW()),
('Patricia Lim', 'patricia.lim@email.com', '$2y$10$YourHashedPasswordHere7', '+63923789012', 'customer', NOW(), NOW());

-- ============================================================================
-- INSERT: Categories (4 Bag Categories)
-- ============================================================================
INSERT INTO categories (category_name, description) VALUES
('Tote Bag', 'Spacious and stylish tote bags perfect for everyday use'),
('Shoulder Bag', 'Classic shoulder bags ideal for professionals and casual outings'),
('Backpack', 'Durable backpacks for travel, school, and outdoor activities'),
('Handbag', 'Elegant handbags and clutches for special occasions');

-- ============================================================================
-- INSERT: Products (12 Second-Hand Bags)
-- ============================================================================
INSERT INTO products (category_id, product_name, brand, description, price, bag_condition, color, material, stock, status, created_at, updated_at) VALUES
(1, 'Canvas Tote with Leather Handles', 'Coach', 'Spacious canvas tote with genuine leather handles and side pockets', 2500.00, 'Excellent', 'Navy Blue', 'Canvas & Leather', 5, 'available', NOW(), NOW()),
(1, 'Designer Shopper Tote', 'Michael Kors', 'Large structured tote with multiple compartments and MK signature', 3200.00, 'Good', 'Cognac Brown', 'Leather', 3, 'available', NOW(), NOW()),
(2, 'Classic Leather Crossbody', 'Fossil', 'Vintage-inspired leather crossbody bag with adjustable strap', 1800.00, 'Fair', 'Burgundy', 'Genuine Leather', 2, 'available', NOW(), NOW()),
(2, 'Premium Shoulder Bag', 'Anne Klein', 'Professional shoulder bag with zippered pockets and dust bag included', 2800.00, 'Excellent', 'Black', 'Leather', 4, 'available', NOW(), NOW()),
(3, 'Travel Backpack with USB Port', 'Samsonite', 'Water-resistant backpack with multiple compartments and laptop sleeve', 2200.00, 'Good', 'Gray', 'Nylon & Polyester', 6, 'available', NOW(), NOW()),
(3, 'Vintage Canvas Backpack', 'Unbranded', 'Retro canvas backpack perfect for college or casual travels', 1200.00, 'Fair', 'Olive Green', 'Canvas', 3, 'available', NOW(), NOW()),
(4, 'Evening Clutch with Chain', 'ALDO', 'Elegant beaded clutch with gold chain strap for formal events', 1500.00, 'Excellent', 'Silver', 'Beaded Fabric', 2, 'available', NOW(), NOW()),
(4, 'Structured Handbag', 'Charles & Keith', 'Sophisticated structured handbag with top handle and shoulder strap', 2000.00, 'Good', 'Camel', 'Leather', 1, 'available', NOW(), NOW()),
(1, 'Market Tote Bag', 'Baggu', 'Lightweight and foldable nylon tote, perfect for shopping and errands', 800.00, 'Excellent', 'White', 'Nylon', 8, 'available', NOW(), NOW()),
(2, 'Hobo Shoulder Bag', 'Dooney & Bourke', 'Soft leather hobo bag with decorative stitching and charm', 2400.00, 'Good', 'Tan', 'Leather', 2, 'available', NOW(), NOW()),
(3, 'School Daypack', 'The North Face', 'Durable outdoor backpack with padded straps and rain cover', 3000.00, 'Fair', 'Black', 'Nylon', 4, 'available', NOW(), NOW()),
(4, 'Crossbody Clutch', 'Kate Spade', 'Chic crossbody clutch with adjustable strap and multiple pockets', 1700.00, 'Excellent', 'Blush Pink', 'Leather', 3, 'available', NOW(), NOW());

-- ============================================================================
-- INSERT: Product Images (12 Images)
-- ============================================================================
INSERT INTO product_images (product_id, image_url, created_at) VALUES
(1, 'https://cdn.bagcycle.com/products/img/coach-tote-001.jpg', NOW()),
(2, 'https://cdn.bagcycle.com/products/img/mk-shopper-002.jpg', NOW()),
(3, 'https://cdn.bagcycle.com/products/img/fossil-crossbody-003.jpg', NOW()),
(4, 'https://cdn.bagcycle.com/products/img/ak-shoulder-004.jpg', NOW()),
(5, 'https://cdn.bagcycle.com/products/img/samsonite-backpack-005.jpg', NOW()),
(6, 'https://cdn.bagcycle.com/products/img/canvas-backpack-006.jpg', NOW()),
(7, 'https://cdn.bagcycle.com/products/img/aldo-clutch-007.jpg', NOW()),
(8, 'https://cdn.bagcycle.com/products/img/ck-handbag-008.jpg', NOW()),
(9, 'https://cdn.bagcycle.com/products/img/baggu-tote-009.jpg', NOW()),
(10, 'https://cdn.bagcycle.com/products/img/db-hobo-010.jpg', NOW()),
(11, 'https://cdn.bagcycle.com/products/img/tnf-daypack-011.jpg', NOW()),
(12, 'https://cdn.bagcycle.com/products/img/ks-clutch-012.jpg', NOW());

-- ============================================================================
-- INSERT: Addresses (5 Customer Addresses)
-- ============================================================================
INSERT INTO addresses (user_id, full_name, contact_number, province, city, barangay, street_address, postal_code, is_default, created_at) VALUES
(3, 'Ana Garcia', '+63919345678', 'Metro Manila', 'Makati', 'Bel-Air', '123 Ayala Avenue, Bel-Air Heights', '1226', TRUE, NOW()),
(4, 'Carlos Reyes', '+63920456789', 'Metro Manila', 'Taguig', 'BGC', '456 5th Avenue, Bonifacio Global City', '1634', TRUE, NOW()),
(5, 'Rosa Mendoza', '+63921567890', 'Cavite', 'Dasmariñas', 'Sampaloc', '789 Aguinaldo Highway, Sampaloc Heights', '4114', TRUE, NOW()),
(6, 'Miguel Fernandez', '+63922678901', 'Quezon City', 'Quezon City', 'Cubao', '321 EDSA, Cubao Towers', '1109', TRUE, NOW()),
(7, 'Patricia Lim', '+63923789012', 'Metro Manila', 'Pasig', 'Cainta', '654 Capitol Commons, San Miguel Avenue', '1603', TRUE, NOW());

-- ============================================================================
-- INSERT: Orders (6 Orders)
-- ============================================================================
INSERT INTO orders (user_id, address_id, order_date, total_amount, order_status, created_at, updated_at) VALUES
(3, 1, NOW() - INTERVAL 15 DAY, 5700.00, 'Completed', NOW() - INTERVAL 15 DAY, NOW() - INTERVAL 2 DAY),
(4, 2, NOW() - INTERVAL 12 DAY, 4000.00, 'Completed', NOW() - INTERVAL 12 DAY, NOW() - INTERVAL 1 DAY),
(5, 3, NOW() - INTERVAL 8 DAY, 2500.00, 'Ready for Pickup', NOW() - INTERVAL 8 DAY, NOW() - INTERVAL 1 DAY),
(6, 4, NOW() - INTERVAL 5 DAY, 3700.00, 'Processing', NOW() - INTERVAL 5 DAY, NOW()),
(7, 5, NOW() - INTERVAL 3 DAY, 2400.00, 'Pending', NOW() - INTERVAL 3 DAY, NOW()),
(3, 1, NOW() - INTERVAL 1 DAY, 5500.00, 'Pending', NOW() - INTERVAL 1 DAY, NOW());

-- ============================================================================
-- INSERT: Order Items (10 Items across 6 Orders)
-- ============================================================================
INSERT INTO order_items (order_id, product_id, quantity, unit_price, subtotal) VALUES
(1, 1, 1, 2500.00, 2500.00),
(1, 7, 1, 1500.00, 1500.00),
(1, 9, 2, 800.00, 1600.00),
(2, 2, 1, 3200.00, 3200.00),
(2, 6, 1, 1200.00, 1200.00),
(3, 1, 1, 2500.00, 2500.00),
(4, 4, 1, 2800.00, 2800.00),
(4, 9, 1, 800.00, 800.00),
(5, 10, 1, 2400.00, 2400.00),
(6, 5, 1, 2200.00, 2200.00),
(6, 12, 1, 1700.00, 1700.00);

-- ============================================================================
-- INSERT: Payments (6 Payments)
-- ============================================================================
INSERT INTO payments (order_id, payment_date, amount_paid, payment_method, payment_status) VALUES
(1, NOW() - INTERVAL 14 DAY, 5700.00, 'GCash', 'Paid'),
(2, NOW() - INTERVAL 11 DAY, 4000.00, 'Bank Transfer', 'Paid'),
(3, NOW() - INTERVAL 7 DAY, 2500.00, 'Cash on Delivery', 'Pending'),
(4, NOW() - INTERVAL 4 DAY, 3700.00, 'GCash', 'Pending'),
(5, NOW() - INTERVAL 2 DAY, 2400.00, 'Cash on Delivery', 'Pending'),
(6, NOW() - INTERVAL 1 DAY, 5500.00, 'Bank Transfer', 'Pending');

-- ============================================================================
-- INSERT: Reviews (6 Reviews)
-- ============================================================================
INSERT INTO reviews (product_id, user_id, rating, comment, review_date) VALUES
(1, 3, 5, 'Excellent quality! The bag is exactly as described. Very spacious and the leather handles are genuine. Highly recommended!', NOW() - INTERVAL 5 DAY),
(2, 4, 4, 'Great tote bag in good condition. There are minor scratches but nothing noticeable. Good value for money.', NOW() - INTERVAL 3 DAY),
(7, 3, 5, 'Perfect clutch for my cousin\'s wedding! The beading is beautiful and it\'s very elegant. Great purchase!', NOW() - INTERVAL 4 DAY),
(6, 5, 3, 'Decent backpack for the price. Canvas quality is good but shows some wear from previous use. Still functional and good.', NOW() - INTERVAL 6 DAY),
(10, 6, 4, 'Nice hobo bag with authentic Dooney & Bourke quality. Would recommend to anyone looking for a classic style.', NOW() - INTERVAL 2 DAY),
(5, 7, 5, 'Best travel backpack I\'ve bought! Lots of compartments, very sturdy, and the USB port is super convenient.', NOW() - INTERVAL 8 DAY);

-- ============================================================================
-- End of Sample Data
-- ============================================================================
