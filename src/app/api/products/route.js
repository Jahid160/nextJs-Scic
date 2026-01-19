import { MongoClient, ServerApiVersion, ObjectId } from "mongodb";
import { NextResponse } from "next/server";

/**
 * MongoDB Connection URI
 * Make sure DB_USER and DB_PASS are defined in .env.local
 */
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@bdpro.cwpjxwk.mongodb.net/?appName=BDPro`;

/**
 * MongoDB Client
 */
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

/* ===========================
   POST: Create New Product
   =========================== */
export async function POST(request) {
  try {
    await client.connect();

    const db = client.db("ScicNext");
    const collection = db.collection("products");

    const body = await request.json();

    const newProduct = {
      title: body.title,
      description: body.description,
      price: body.price,
      oldPrice: body.oldPrice,
      discount: body.discount,
      rating: body.rating,
      category: body.category,
      stock: body.stock,
      image: body.image,
      createdAt: new Date(),
    };

    const result = await collection.insertOne(newProduct);

    return NextResponse.json(
      {
        message: "Product created successfully",
        id: result.insertedId,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST Error:", error);
    return NextResponse.json(
      { message: "Failed to create product", error: error.message },
      { status: 500 }
    );
  }
}

/* ===========================
   GET: Fetch Products
   - All products
   - Single product by ID
   =========================== */
export async function GET(request) {
  try {
    await client.connect();

    const db = client.db("ScicNext");
    const collection = db.collection("products");

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    // 🔹 Get single product (Details Page)
    if (id) {
      const product = await collection.findOne({
        _id: new ObjectId(id),
      });

      if (!product) {
        return NextResponse.json(
          { message: "Product not found" },
          { status: 404 }
        );
      }

      return NextResponse.json(product);
    }

    // 🔹 Get all products (Home Page)
    const products = await collection
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json(products);
  } catch (error) {
    console.error("GET Error:", error);
    return NextResponse.json(
      { message: "Failed to fetch products" },
      { status: 500 }
    );
  }
}
