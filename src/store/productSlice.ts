import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const serverUrl = process.env.serverurl;

// Thunks
export const fetchProducts = createAsyncThunk(
  "product/fetchProducts",
  async (params?: {
    search?: string;
    minPrice?: number;
    maxPrice?: number;
    category?: string;
  }) => {
    const url = new URL(`${serverUrl}/product/api/products`);
    if (params?.search) url.searchParams.append("search", params.search);
    if (params?.minPrice)
      url.searchParams.append("minPrice", params.minPrice.toString());
    if (params?.maxPrice)
      url.searchParams.append("maxPrice", params.maxPrice.toString());
    if (params?.category) url.searchParams.append("category", params.category);
    const res = await fetch(url.toString());
    return await res.json();
  }
);

export const fetchProductById = createAsyncThunk(
  "product/fetchProductById",
  async (id: string) => {
    const res = await fetch(`${serverUrl}/product/api/products/${id}`);
    return await res.json();
  }
);

export const addProduct = createAsyncThunk(
  "product/addProduct",
  async (productData: any) => {
    const res = await fetch(`${serverUrl}/product/api/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(productData),
    });
    return await res.json();
  }
);

export const editProduct = createAsyncThunk(
  "product/editProduct",
  async ({ id, productData }: { id: string; productData: any }) => {
    const res = await fetch(`${serverUrl}/product/api/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(productData),
    });
    return await res.json();
  }
);

export const deleteProduct = createAsyncThunk(
  "product/deleteProduct",
  async (id: string) => {
    const res = await fetch(`${serverUrl}/product/api/products/${id}`, {
      method: "DELETE",
    });
    return await res.json();
  }
);

const productSlice = createSlice({
  name: "product",
  initialState: { products: [], product: null, loading: false, error: null },
  reducers: {
    setProducts: (state, action) => {
      state.products = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? null;
      })
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.product = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.products.push(action.payload);
      })
      .addCase(editProduct.fulfilled, (state, action) => {
        state.products = state.products.map((p: any) =>
          p._id === action.payload._id ? action.payload : p
        );
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.products = state.products.filter(
          (p: any) => p._id !== action.payload._id
        );
      });
  },
});

export const { setProducts } = productSlice.actions;
export default productSlice.reducer;
