-- ============================================================================
-- BagCycle: Presentation & Defense SQL Queries
-- Demonstrating various SQL techniques and business insights
-- ============================================================================

-- ============================================================================
-- QUERY 1: Simple SELECT - List All Products
-- ============================================================================
-- Title: All Products with Basic Details
-- Description: Retrieves all products with their basic information sorted by name.

SELECT 
  product_id,
  product_name,
  brand,
  price,
  stock,
  status
FROM products
ORDER BY product_name ASC;

-- ============================================================================
-- QUERY 2: WHERE Condition - Products with Low Stock
-- ============================================================================
-- Title: Products with Low Stock Warning
-- Description: Identifies products with 3 or fewer items in stock that may need reordering.

SELECT 
  product_id,
  product_name,
  brand,
  stock,
  price
FROM products
WHERE stock <= 3 AND status = 'available'
ORDER BY stock ASC;

-- ============================================================================
-- QUERY 3: WHERE & ORDER BY - Expensive Products in Good Condition
-- ============================================================================
-- Title: Premium Second-Hand Bags Above PHP 2,000
-- Description: Shows high-value products in good or excellent condition sorted by price descending.

SELECT 
  product_name,
  brand,
  price,
  bag_condition,
  color,
  stock
FROM products
WHERE price >= 2000 AND bag_condition IN ('Good', 'Excellent')
ORDER BY price DESC;

-- ============================================================================
-- QUERY 4: INNER JOIN - Products with Categories
-- ============================================================================
-- Title: All Products Listed with Their Categories
-- Description: Displays each product name along with its category using INNER JOIN.

SELECT 
  p.product_id,
  p.product_name,
  p.brand,
  c.category_name,
  p.price,
  p.bag_condition
FROM products p
INNER JOIN categories c ON p.category_id = c.category_id
ORDER BY c.category_name, p.product_name;

-- ============================================================================
-- QUERY 5: INNER JOIN - Orders with Customer Details
-- ============================================================================
-- Title: All Orders with Customer Information
-- Description: Shows each order with the customer's full name, email, and order details.

SELECT 
  o.order_id,
  u.full_name,
  u.email,
  u.contact_number,
  o.order_date,
  o.total_amount,
  o.order_status
FROM orders o
INNER JOIN users u ON o.user_id = u.user_id
ORDER BY o.order_date DESC;

-- ============================================================================
-- QUERY 6: LEFT JOIN - Products with Image Count
-- ============================================================================
-- Title: All Products with Image Availability Status
-- Description: Shows all products and counts their associated images, using LEFT JOIN to include products with no images.

SELECT 
  p.product_id,
  p.product_name,
  p.brand,
  COUNT(pi.image_id) AS image_count,
  p.price
FROM products p
LEFT JOIN product_images pi ON p.product_id = pi.product_id
GROUP BY p.product_id, p.product_name, p.brand, p.price
ORDER BY image_count DESC;

-- ============================================================================
-- QUERY 7: LEFT JOIN - All Customers with Their Review Count
-- ============================================================================
-- Title: Customer Review Activity
-- Description: Lists all customers and counts how many reviews they've posted, with customers who haven't reviewed shown as 0.

SELECT 
  u.user_id,
  u.full_name,
  u.email,
  COUNT(r.review_id) AS total_reviews
FROM users u
LEFT JOIN reviews r ON u.user_id = r.user_id
WHERE u.role = 'customer'
GROUP BY u.user_id, u.full_name, u.email
ORDER BY total_reviews DESC;

-- ============================================================================
-- QUERY 8: GROUP BY with COUNT - Total Orders Per Customer
-- ============================================================================
-- Title: Top Customers by Number of Orders
-- Description: Counts total orders for each customer and displays them in descending order.

SELECT 
  u.user_id,
  u.full_name,
  u.email,
  COUNT(o.order_id) AS total_orders,
  SUM(o.total_amount) AS total_spent
FROM users u
LEFT JOIN orders o ON u.user_id = o.user_id
WHERE u.role = 'customer'
GROUP BY u.user_id, u.full_name, u.email
ORDER BY total_orders DESC;

-- ============================================================================
-- QUERY 9: GROUP BY with SUM - Sales by Category
-- ============================================================================
-- Title: Revenue Generated Per Product Category
-- Description: Calculates total revenue and number of items sold for each bag category.

SELECT 
  c.category_id,
  c.category_name,
  COUNT(oi.order_item_id) AS items_sold,
  SUM(oi.subtotal) AS total_revenue,
  ROUND(AVG(oi.unit_price), 2) AS avg_price
FROM categories c
LEFT JOIN products p ON c.category_id = p.category_id
LEFT JOIN order_items oi ON p.product_id = oi.product_id
GROUP BY c.category_id, c.category_name
ORDER BY total_revenue DESC;

-- ============================================================================
-- QUERY 10: GROUP BY with HAVING - Categories with High Sales Volume
-- ============================================================================
-- Title: Top-Performing Categories (More Than 2 Items Sold)
-- Description: Shows categories that have sold more than 2 items, filtered using HAVING clause.

SELECT 
  c.category_name,
  COUNT(oi.order_item_id) AS items_sold,
  SUM(oi.subtotal) AS total_revenue
FROM categories c
LEFT JOIN products p ON c.category_id = p.category_id
LEFT JOIN order_items oi ON p.product_id = oi.product_id
GROUP BY c.category_id, c.category_name
HAVING COUNT(oi.order_item_id) > 2
ORDER BY items_sold DESC;

-- ============================================================================
-- QUERY 11: Aggregate Functions - Product Statistics
-- ============================================================================
-- Title: Overall Product Statistics
-- Description: Displays aggregate statistics including count, average price, min/max prices, and total stock.

SELECT 
  COUNT(product_id) AS total_products,
  ROUND(AVG(price), 2) AS avg_price,
  MIN(price) AS lowest_price,
  MAX(price) AS highest_price,
  SUM(stock) AS total_stock_available,
  ROUND(AVG(stock), 2) AS avg_stock_per_product
FROM products
WHERE status = 'available';

-- ============================================================================
-- QUERY 12: Aggregate with GROUP BY - Average Rating Per Product
-- ============================================================================
-- Title: Product Ratings and Review Counts
-- Description: Shows average rating, review count, and product details for all reviewed products.

SELECT 
  p.product_id,
  p.product_name,
  p.brand,
  COUNT(r.review_id) AS total_reviews,
  ROUND(AVG(r.rating), 2) AS avg_rating,
  p.price
FROM products p
LEFT JOIN reviews r ON p.product_id = r.product_id
GROUP BY p.product_id, p.product_name, p.brand, p.price
ORDER BY avg_rating DESC, total_reviews DESC;

-- ============================================================================
-- QUERY 13: SUBQUERY - Products Never Reviewed
-- ============================================================================
-- Title: Products with No Customer Reviews Yet
-- Description: Uses a subquery to find all products that haven't received any reviews from customers.

SELECT 
  product_id,
  product_name,
  brand,
  price,
  stock
FROM products
WHERE product_id NOT IN (SELECT DISTINCT product_id FROM reviews)
ORDER BY product_name;

-- ============================================================================
-- QUERY 14: SUBQUERY - Orders Above Average Order Value
-- ============================================================================
-- Title: Orders Exceeding the Average Order Amount
-- Description: Shows orders with total amount higher than the average order value across all orders.

SELECT 
  o.order_id,
  u.full_name,
  o.order_date,
  o.total_amount,
  ROUND((SELECT AVG(total_amount) FROM orders), 2) AS avg_order_value
FROM orders o
INNER JOIN users u ON o.user_id = u.user_id
WHERE o.total_amount > (SELECT AVG(total_amount) FROM orders)
ORDER BY o.total_amount DESC;

-- ============================================================================
-- QUERY 15: Multi-Table JOIN - Order Details with All Related Information
-- ============================================================================
-- Title: Complete Order Details with Products, Payments, and Addresses
-- Description: Comprehensive view of orders showing customer, products ordered, quantities, payments, and delivery address.

SELECT 
  o.order_id,
  u.full_name AS customer_name,
  u.email,
  p.product_name,
  p.brand,
  oi.quantity,
  oi.unit_price,
  oi.subtotal,
  o.total_amount,
  o.order_status,
  o.order_date,
  pay.payment_method,
  pay.payment_status,
  a.city,
  a.barangay
FROM orders o
INNER JOIN users u ON o.user_id = u.user_id
INNER JOIN order_items oi ON o.order_id = oi.order_id
INNER JOIN products p ON oi.product_id = p.product_id
LEFT JOIN payments pay ON o.order_id = pay.order_id
LEFT JOIN addresses a ON o.address_id = a.address_id
ORDER BY o.order_date DESC, o.order_id;

-- ============================================================================
-- QUERY 16: Most Ordered Products
-- ============================================================================
-- Title: Best-Selling Products by Order Count
-- Description: Ranks products by how many times they've been ordered and calculates total revenue per product.

SELECT 
  p.product_id,
  p.product_name,
  p.brand,
  c.category_name,
  COUNT(oi.order_item_id) AS times_ordered,
  SUM(oi.quantity) AS total_quantity_sold,
  SUM(oi.subtotal) AS total_revenue,
  ROUND(AVG(oi.unit_price), 2) AS avg_selling_price
FROM products p
LEFT JOIN categories c ON p.category_id = c.category_id
LEFT JOIN order_items oi ON p.product_id = oi.product_id
GROUP BY p.product_id, p.product_name, p.brand, c.category_name
ORDER BY times_ordered DESC;

-- ============================================================================
-- QUERY 17: Payment Status Summary
-- ============================================================================
-- Title: Payment Status Distribution
-- Description: Shows breakdown of payment statuses with order counts and total amounts.

SELECT 
  payment_status,
  COUNT(payment_id) AS payment_count,
  SUM(amount_paid) AS total_amount,
  ROUND(AVG(amount_paid), 2) AS avg_amount
FROM payments
GROUP BY payment_status
ORDER BY payment_count DESC;

-- ============================================================================
-- QUERY 18: Orders Status Overview
-- ============================================================================
-- Title: Order Status Pipeline Overview
-- Description: Provides a summary of all orders broken down by current status to track order processing.

SELECT 
  order_status,
  COUNT(order_id) AS order_count,
  ROUND(AVG(total_amount), 2) AS avg_order_value,
  SUM(total_amount) AS total_revenue,
  MAX(order_date) AS most_recent_order
FROM orders
GROUP BY order_status
ORDER BY order_count DESC;

-- ============================================================================
-- QUERY 19: Customer Lifetime Value with Purchase Frequency
-- ============================================================================
-- Title: Customer Lifetime Value Analysis
-- Description: Calculates total spending, order count, and average order value for each customer for VIP identification.

SELECT 
  u.user_id,
  u.full_name,
  u.email,
  COUNT(o.order_id) AS total_purchases,
  SUM(o.total_amount) AS lifetime_value,
  ROUND(AVG(o.total_amount), 2) AS avg_purchase_amount,
  MAX(o.order_date) AS last_purchase_date
FROM users u
LEFT JOIN orders o ON u.user_id = o.user_id
WHERE u.role = 'customer'
GROUP BY u.user_id, u.full_name, u.email
HAVING COUNT(o.order_id) > 0
ORDER BY lifetime_value DESC;

-- ============================================================================
-- QUERY 20: Products by Condition Status
-- ============================================================================
-- Title: Product Inventory Breakdown by Condition
-- Description: Groups products by their condition status and shows inventory distribution and pricing trends.

SELECT 
  bag_condition,
  COUNT(product_id) AS product_count,
  ROUND(AVG(price), 2) AS avg_price,
  MIN(price) AS lowest_price,
  MAX(price) AS highest_price,
  SUM(stock) AS total_stock
FROM products
WHERE status = 'available'
GROUP BY bag_condition
ORDER BY product_count DESC;

-- ============================================================================
-- End of Presentation Queries
-- ============================================================================
