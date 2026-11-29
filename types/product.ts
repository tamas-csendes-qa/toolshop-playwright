export interface Category {
    name: string;
    slug: string;
}

export interface Brand {
    name: string;
}

export interface Product {
    id: string;
    name: string;
    price: number;
    in_stock: boolean;
    is_rental: boolean;
    category: Category;
    brand: Brand;
}

export interface ProductsResponse {
    current_page: number;
    data: Product[];
    last_page: number;
    per_page: number;
    total: number;
}