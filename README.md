🔧 WHAT YOU HAVE TO BUILD (3 Portals)
You’re making a system for a restaurant with 3 sides (portals):

1. Customer Portal (Frontend)
This is what a regular customer (person ordering food) sees:

A menu page that:

Shows all the available food items.

Items are shown category-wise (like "Starters", "Main Course", "Desserts").

Each item can be added with:

Quantity (like 2 biryanis)

Custom instructions (like “extra spicy” or “no onion”).

An Order Summary page:

Asks for Table Number (to know where food should go).

Shows list of selected items with:

Quantity

Total price

Instructions

A bill/invoice page, generated once the admin finalizes the order.

2. Chef/Kitchen Portal
This is for chefs (backend kitchen staff) to see what they need to cook:

A dashboard that:

Shows all orders placed.

Shows table number, food items, quantity, and instructions.

Chefs can mark an item or full order as "completed" once it's cooked.

3. Admin Portal
This is for the manager or owner of the restaurant:

Can see all current/ongoing orders.

Can change the state/status of an order (like "Cooking", "Completed", etc.).

Can generate the final bill for a customer.

Has a separate page to view the full history of all orders ever made (for records, analysis, etc.).

💡 Extra Features You MUST Implement
Search, Filter & Pagination:

On all sides (customer, chef, admin), allow users to:

Search food items or orders.

Filter by category, status, etc.

Split large lists into pages using pagination.

Authentication (JWT + bcrypt):

Each user (admin, chef, customer login) must log in securely.

Use JWT tokens to manage sessions.

Store passwords hashed with bcrypt.

Self-salting means generating a salt manually and passing it to bcrypt (instead of using bcrypt’s default behavior).

🛠️ Tech Stack (as per your plan)
Component	You will use
Frontend	React.js
Backend	Node.js + Express
Database	MongoDB
Authentication	JWT + bcrypt
Styling	Bootstrap / Tailwind (your choice)

✅ What You’ll Need To Do (Step-by-Step View)
1. Design the Database (MongoDB)
Collections you’ll need:

users (admin, chef, customer) with hashed passwords

menuItems (name, category, price, etc.)

orders (items, tableNumber, instructions, status, etc.)

2. Build the Backend (Node.js + Express)
APIs for:

User signup/login (JWT + bcrypt)

Get menu items (with category filter, search, pagination)

Place order (POST order)

Get orders (for chef/admin)

Update order/item status (chef/admin)

Generate bill (admin)

View order history (admin)

3. Build Frontend (React)
Make separate UIs for:

Customer (Menu, Order summary, Final bill)

Chef (See orders, mark done)

Admin (Track all orders, change status, generate bills, view history)

Use:

React Router (for navigation)

Redux or Context (optional, if needed for state management)

Axios (to call backend APIs)

🧠 Pro Tips:
Start with customer flow first (menu → order → place order).

Then do chef’s part (show orders, mark items).

Finish with admin (manage orders, view history).

Finally add search, filter, and pagination to make it polished.