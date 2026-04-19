import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    originalPrice: {
      type: Number,
    },

    category: {
      type: String,
      required: true,
      enum: ["women", "men", "kids", "accessories"],
    },

    subcategory: {
      type: String,
    },

    sizes: [
      {
        type: String,
      },
    ],

    colors: [
      {
        name: String,
        hex: String,
      },
    ],

    images: [
      {
        type: String,
        required: true,
      },
    ],

    stock: {
      type: Number,
      default: 0,
    },

    isNew: {
      type: Boolean,
      default: false,
    },

    isSale: {
      type: Boolean,
      default: false,
    },

    isBestseller: {
      type: Boolean,
      default: false,
    },

    rating: {
      type: Number,
      default: 0,
    },

    reviews: {
      type: Number,
      default: 0,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
