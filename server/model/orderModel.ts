import mongoose, { model, Schema, Document } from "mongoose";
import { IUser } from "./userModel.js";

export interface ICartProduct extends Document {
	id: string;
	name: string;
	price: number;
	desc: string;
	image: string;
	quantity: number;
}

export type OrderStatusType =
	| "Pending"
	| "Preparing"
	| "Dispatched"
	| "Delivered"
	| "All";

export interface IOrder extends Document {
	_id: mongoose.Types.ObjectId;
	orderNumber: string;
	userId: mongoose.Types.ObjectId | IUser;
	// userName: string;
	// userEmail: string;
	// phone: string;
	// streetAddress: string;
	// city: string;
	totalAmount: string;
	cartProducts: ICartProduct[];
	tran_id: string;
	val_id?: string;
	paymentGatewayUrl?: string;
	idempotencyKey?: string;
	paid: boolean;
	status: OrderStatusType;
	createdAt: Date;
	updatedAt: Date;
}

const OrderSchema = new Schema<IOrder>(
	{
		userId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		orderNumber: {
			type: String,
			required: true,
			unique: true,
		},
		// userName: { type: String, required: true },
		// userEmail: { type: String, required: true },
		// phone: { type: String, required: true },
		// streetAddress: { type: String, required: true },
		// city: { type: String, required: true },
		totalAmount: { type: String, required: true },
		cartProducts: { type: [Object], required: true },
		tran_id: { type: String, required: true, unique: true },
		val_id: { type: String },
		paymentGatewayUrl: { type: String },
		idempotencyKey: { type: String },
		paid: { type: Boolean, default: false, required: true },
		status: {
			type: String,
			default: "Pending",
			enum: ["Pending", "Preparing", "Dispatched", "Delivered"],
			required: true,
		},
	},
	{ timestamps: true },
);

// Auto-delete documents where:
// 1. 'paid' is false
// 2. 'createdAt' is older than 3600 seconds (1 hour)
OrderSchema.index(
	{ createdAt: 1 },
	{
		expireAfterSeconds: 3600,
		partialFilterExpression: { paid: false },
	},
);

// Set unique: true
// so that duplicate orders for same `user + idempotency key` don't exist.
OrderSchema.index(
	{ userId: 1, idempotencyKey: 1 },
	{
		unique: true,
		partialFilterExpression: { idempotencyKey: { $type: "string" } },
	},
);

export const Order = model<IOrder>("Order", OrderSchema);
