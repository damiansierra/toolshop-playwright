export interface ProductImage {
  readonly id: string;
  readonly by_name: string;
  readonly by_url: string;
  readonly source_name: string;
  readonly source_url: string;
  readonly file_name: string;
  readonly title: string;
}

export interface ProductCategory {
  readonly id: string;
  readonly name: string;
  readonly slug: string;
}

export interface ProductBrand {
  readonly id: string;
  readonly name: string;
}

export interface Product {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly price: number;
  readonly is_location_offer: boolean;
  readonly is_rental: boolean;
  readonly co2_rating: string | null;
  readonly in_stock: boolean;
  readonly is_eco_friendly: boolean;
  readonly product_image: ProductImage;
  readonly category: ProductCategory;
  readonly brand: ProductBrand;
}

export interface ProductsResponse {
  readonly current_page: number;
  readonly data: readonly Product[];
  readonly from: number | null;
  readonly last_page: number;
  readonly per_page: number;
  readonly to: number | null;
  readonly total: number;
}
