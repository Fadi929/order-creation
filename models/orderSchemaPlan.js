// models/orderSchemaPlan.js

/*
🧾 Order Schema Plan

Fields:
- customerName: required string
- orderDate: Date, defaults to now
- orderItems: array of { productId, quantity, price }
- totalAmount: must equal sum of (quantity × price)
*/

const orderSchema = {
  customerName: {
    type: String,
    required: [true, "Customer name is required"],
  },
  orderDate: {
    type: Date,
    default: Date.now,
  },
  orderItems: [
    {
      productId: { type: String, required: true },
      quantity: { type: Number, required: true, min: 1 },
      price: { type: Number, required: true, min: 0 },
    },
  ],
  totalAmount: {
    type: Number,
    required: true,
    validate: {
      validator: function (value) {
        const sum = this.orderItems.reduce(
          (acc, item) => acc + item.quantity * item.price,
          0
        );
        return value === sum;
      },
      message: "Total amount must match sum of order items",
    },
  },
};

console.log("✅ Order schema documented successfully.");
