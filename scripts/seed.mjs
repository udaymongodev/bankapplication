import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) throw new Error("Set MONGODB_URI before running seed.");

const userSchema = new mongoose.Schema(
  { name: String, email: { type: String, unique: true }, password: String, role: { type: String, default: "user" } },
  { timestamps: true },
);
const accountSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    accountNumber: { type: String, unique: true },
    accountType: String,
    balance: Number,
    isFrozen: { type: Boolean, default: false },
  },
  { timestamps: true },
);
const transactionSchema = new mongoose.Schema(
  {
    accountId: { type: mongoose.Schema.Types.ObjectId, ref: "Account" },
    type: String,
    amount: Number,
    status: String,
    description: String,
  },
  { timestamps: true },
);

const User = mongoose.models.User || mongoose.model("User", userSchema);
const Account = mongoose.models.Account || mongoose.model("Account", accountSchema);
const Transaction = mongoose.models.Transaction || mongoose.model("Transaction", transactionSchema);

await mongoose.connect(MONGODB_URI);
await Promise.all([User.deleteMany({}), Account.deleteMany({}), Transaction.deleteMany({})]);

await User.create({
  name: "Admin User",
  email: "admin@bank.com",
  password: await bcrypt.hash("admin123", 10),
  role: "admin",
});

const user = await User.create({
  name: "John Doe",
  email: "john@bank.com",
  password: await bcrypt.hash("user1234", 10),
  role: "user",
});

const [a1, a2] = await Account.create([
  { userId: user._id, accountNumber: "BA1000000001", accountType: "savings", balance: 1500 },
  { userId: user._id, accountNumber: "BA1000000002", accountType: "current", balance: 600 },
]);

await Transaction.create([
  { accountId: a1._id, type: "deposit", amount: 1000, status: "success", description: "Initial deposit" },
  { accountId: a1._id, type: "withdraw", amount: 200, status: "success", description: "ATM withdrawal" },
  { accountId: a2._id, type: "deposit", amount: 600, status: "success", description: "Salary credit" },
]);

console.log("Seed complete.");
console.log("Admin: admin@bank.com / admin123");
console.log("User: john@bank.com / user1234");

await mongoose.disconnect();
