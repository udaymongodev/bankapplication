import { Model, Schema, Types, model, models } from "mongoose";

export interface ITransaction {
  _id: Types.ObjectId;
  accountId: Types.ObjectId;
  toAccountId?: Types.ObjectId;
  type: "deposit" | "withdraw" | "transfer";
  amount: number;
  status: "success" | "failed";
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const transactionSchema = new Schema<ITransaction>(
  {
    accountId: { type: Schema.Types.ObjectId, ref: "Account", required: true, index: true },
    toAccountId: { type: Schema.Types.ObjectId, ref: "Account" },
    type: { type: String, enum: ["deposit", "withdraw", "transfer"], required: true },
    amount: { type: Number, required: true, min: 0 },
    status: { type: String, enum: ["success", "failed"], default: "success" },
    description: { type: String, trim: true },
  },
  { timestamps: true },
);

const Transaction =
  (models.Transaction as Model<ITransaction>) || model<ITransaction>("Transaction", transactionSchema);
export default Transaction;
