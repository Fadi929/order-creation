## **Adding and Validating Orders in DB via Bruno – Order System Boilerplate**

This live practical session focuses on planning and documenting a **secure order creation feature**. You’ll define a Mongoose schema with nested fields and validations, calculate the total order amount, and prepare to test the `/orders` API using **Bruno**.

Instead of adding products, we’ll build the foundations of an **Order Management System**.

### **1. Scenario Overview**

You're developing the backend for an **online shopping platform**. The system should allow:

- Creating a new customer order
- Validating nested inputs (e.g., order items with product ID, quantity, and price)
- Calculating total order value from individual items

Each order record includes:

- `customerName` (String, required)
- `orderDate` (Date, default: current date)
- `orderItems` (Array of subdocuments, each with `productId`, `quantity`, `price`)
- `totalAmount` (Number, required, calculated from order items)

### **2. Plan Your API Endpoint**

Define the route needed to handle new order submissions:

| Endpoint       | Description        |
| -------------- | ------------------ |
| POST `/orders` | Create a new order |

Use RESTful standards and follow clean backend design practices.

### **3. Choose the Right Mongoose + Logic Methods**

Use Mongoose schema features to enforce nested validation and business rules:

| Task                         | Method or Tool                          |
| ---------------------------- | --------------------------------------- |
| Create a new order           | `Order.create()`                        |
| Validate order items         | Array of subdocuments in schema         |
| Check quantity and price     | Mongoose `min` validator                |
| Set order date automatically | `default: Date.now` in schema           |
| Calculate totalAmount        | Logic in `OrderSchema.pre('save')` hook |

### **4. Testing with API Client**

Use **Bruno** or **Postman** to simulate order scenarios:

- **POST**: Send

  ```json
  {
    "customerName": "Anjali",
    "orderItems": [
      { "productId": "abc123", "quantity": 2, "price": 500 },
      { "productId": "def456", "quantity": 1, "price": 1500 }
    ],
    "totalAmount": 2500
  }
  ```

  and expect a **201 Created** response

- **Validation Test**: Send negative quantity or missing productId and expect **400 Bad Request**

- **Mismatched Total Test**: Send totalAmount not matching sum of items and expect rejection (if validation included)

### **5. Repository and Setup Instructions**

**Fork the StackBlitz Project:**
[Start with the order boilerplate](https://stackblitz.com/edit/stackblitz-starters-order-example?file=README.md)

**Push to GitHub:**

```bash
git init
git remote add origin <your_repo_url>
git add .
git commit -m "Planned order creation flow with nested validation and total logic"
git push -u origin main
```

### **6. Submission Format**

Submit a **PDF** containing:

- GitHub repository link
- Google Drive link to your explanation video (set visibility to `kalvium.community`)
- A short note explaining your schema plan and test strategy

**Example Naming Format:**
`order_creation_<yourname>.pdf`

**Example Content:**

- GitHub: `https://github.com/<your_username>/order_creation`
- Video: Google Drive link
- Note: “Planned secure order creation flow with nested validations, total calculation, and tested endpoints using Bruno.”
