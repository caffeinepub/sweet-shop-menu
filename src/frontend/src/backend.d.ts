import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SweetsSelection {
    quantity: bigint;
    sweetId: bigint;
}
export interface CustomBox {
    id: bigint;
    giftWrapping: boolean;
    personalizedMessage: string;
    userId: bigint;
    selections: Array<SweetsSelection>;
    totalPrice: bigint;
}
export interface CartItem {
    productId: bigint;
    productName: string;
    quantity: bigint;
    price: bigint;
}
export interface Order {
    id: bigint;
    paymentStatus: string;
    paymentMethod: string;
    userId: bigint;
    note: string;
    userAddress: Address;
    items: Array<CartItem>;
    totalPrice: bigint;
    customBox?: CustomBox;
}
export interface Review {
    id: bigint;
    userId: bigint;
    orderId: bigint;
    comment: string;
    rating: bigint;
}
export interface Address {
    streetNumber: string;
    street: string;
    postcode: string;
    city: string;
}
export interface backendInterface {
    addCustomBox(customBox: CustomBox): Promise<void>;
    addOrder(order: Order): Promise<void>;
    addReview(review: Review): Promise<void>;
    getAllCustomBoxes(): Promise<Array<CustomBox>>;
    getAllOrders(): Promise<Array<Order>>;
    getAllReviews(): Promise<Array<Review>>;
}
