import { Model, Schema, Types, model, models } from "mongoose";

export interface IAccount {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  accountNumber: string;
  accountType: "savings" | "current";
  balance: number;
  isFrozen: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const accountSchema = new Schema<IAccount>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    accountNumber: { type: String, required: true, unique: true },
    accountType: { type: String, enum: ["savings", "current"], required: true },
    balance: { type: Number, default: 0, min: 0 },
    isFrozen: { type: Boolean, default: false },
  },
  { timestamps: true },
);

const Account = (models.Account as Model<IAccount>) || model<IAccount>("Account", accountSchema);
export default Account;
