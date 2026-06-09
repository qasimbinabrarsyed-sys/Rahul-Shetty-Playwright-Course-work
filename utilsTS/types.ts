export interface tokenData {
    userEmail: string;
    userPassword: string;
}

export interface orderData {
    orders: {
        country: string;
        productOrderedId: string;
    }[]
}

export interface response {
    token: string;
    orderID: string;
}