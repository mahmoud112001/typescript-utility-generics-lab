/** * TODO: Define a custom type 'ProductCategory' that can only be:
 * "electronics", "clothing", "books", "food"
 */
type ProductCategory = "electronics" | "clothing" | "books" | "food";

/**
 * TODO: Define an interface 'Product'
 */
interface Product {
    id: string;
    name: string;
    price: number;
    category: ProductCategory;
    inStock: boolean;
    quantity?: number; 
}

/**
 * TODO: Define an interface 'Address'
 */
interface Address {
    street: string;
    city: string;
    zipCode: string;
    country: string;
}

/**
 * TODO: Define an interface 'Customer'
 */
interface Customer {
    id: string;
    name: string;
    email: string;
    loyaltyPoints: number;
    address?: Address; 
}

/**
 * TODO: Define an interface 'Discount'
 */
type DiscountType = "percentage" | "fixed";
interface Discount {
    type: DiscountType;
    value: number;
    code?: string;
}

/**
 * TODO: Create an intersection type 'OrderItem'
 * (Product without quantity) + { quantity: number; totalPrice: number }
 */
type OrderItem = Omit<Product, "quantity"> & {
    quantity: number;
    totalPrice: number;
};

/**
 * TODO: Create the 'Order' interface
 */
enum OrderStatus {
    PENDING,
    PROCESSING,
    SHIPPED,
    DELIVERED,
    CANCELLED
}

interface Order {
    id: string;
    customer: Customer;
    items: OrderItem[];
    discount?: Discount;
    shippingAddress: Address;
    orderDate: Date;
    status: OrderStatus;
    readonly totalAmount: number; 
}

// --- Start of Utility Types Section ---

/**
 * TODO: Create a type 'PublicCustomer' (exclude 'loyaltyPoints' from Customer)
 */
type PublicCustomer = Omit<Customer, "loyaltyPoints">;

/**
 * TODO: Create a type 'PartialOrder' (all properties optional)
 */
type PartialOrder = Partial<Order>;

/**
 * TODO: Create a type 'ReadonlyOrder' (all properties readonly)
 */
type ReadonlyOrder = Readonly<Order>;

/**
 * TODO: Create a type 'CustomerWithRequiredAddress' (makes address required)
 */
type CustomerWithRequiredAddress = Customer & { address: Address };

/**
 * TODO: Create a type 'ProductWithoutId' (omits 'id')
 */
type ProductWithoutId = Omit<Product, "id">;

// --- Start of Generics Section ---

/**
 * TODO: Create a generic function 'getItemsById'
 */
function getItemsById<T extends { id: string }>(items: T[], id: string): T[] {
    return items.filter(item => item.id === id);
}

/**
 * TODO: Create a generic interface 'APIResponse<T>'
 */
interface APIResponse<T> {
    success: boolean;
    data: T;
    message?: string;
    timestamp: Date;
}

/**
 * TODO: Create a generic function 'mergeObjects'
 */
function mergeObjects<U extends object, V extends object>(obj1: U, obj2: V): U & V {
    return { ...obj1, ...obj2 };
}

// --- Start of Functions Section ---

/**
 * TODO: Define and Implement function types
 */
type DiscountCalculator = (total: number, discount: Discount) => number;
const calculateDiscount: DiscountCalculator = (total, discount) => {
    if (discount.type === "percentage") {
        return total - (total * (discount.value / 100));
    }
    return total - discount.value;
};

type ShippingCalculator = (weight: number, destination: string) => number;
const calculateShipping: ShippingCalculator = (weight, destination) => {
    return weight * 5; // Simple logic: 5 units per weight
};

type PaymentProcessor = (amount: number, details: Record<string, any>) => Promise<boolean>;
const processPayment: PaymentProcessor = async (amount, details) => {
    console.log(`Processing payment of ${amount}...`);
    return true; // Simulate success
};

/**
 * TODO: Create a function 'createOrderSummary'
 */
function createOrderSummary(order: Order): string {
    return `Order #${order.id} for ${order.customer.name}. Total: ${order.totalAmount}. Status: ${OrderStatus[order.status]}`;
}

//!  Notes on the task : 

/* 1. Generics (T, U, V):
 * Think of these as "placeholders" for types that we define later.
 * - <T>: A single type (e.g., used for API data or a specific object).
 * - <U & V>: Used when working with two different types at once (like merging two objects).
 * - extends: A "constraint" that forces the generic to be a specific shape (e.g., T extends {id: string}).
 */

/*  2. Utility Types (Built-in Helpers):
 * - Omit<T, "key">: Creates a new type by "removing" a specific property.
 * - Partial<T>: Makes all properties in a type "optional" (using ?).
 * - Readonly<T>: Makes all properties "view-only" so they cannot be changed.
 * - NonNullable<T>: Removes 'null' and 'undefined' from a type.
 * - Record<K, V>: A quick way to define an object's Key and Value types.
 */

/*  3. Advanced Concepts:
 * - Intersection (&): Combines two or more types into one "super" type.
 * - Enum: A list of named constants (like OrderStatus: PENDING, SHIPPED).
 * - Readonly Property: Use the 'readonly' keyword to protect specific properties.
 */

/*   4. Function Types:
 * - You can define the "shape" of a function (inputs and output) before writing the actual code.
 * - Example: type MyFunc = (price: number) => string;
 */