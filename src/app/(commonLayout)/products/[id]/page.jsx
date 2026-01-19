import Image from "next/image";
import { notFound } from "next/navigation";

const ProductDetails = async ({ params }) => {
const { id } = await params; 
  console.log(id);

  if (!id) {
    notFound();
  }

const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/products?id=${id}`);

  if (!res.ok) {
    notFound();
  }

  const product = await res.json();
  console.log(product);

  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-10">
      <div className="flex justify-center">
        <Image
          src={product.image}
          alt={product.title}
          width={400}
          height={400}
          className="rounded-lg object-cover"
        />
      </div>

      <div>
        <h1 className="text-3xl font-bold mb-3">{product.title}</h1>

        <div className="flex items-center gap-4 mb-2">
          <span className="text-2xl font-semibold text-green-600">
            ${product.price}
          </span>

          {product.oldPrice && (
            <span className="line-through text-gray-500">
              ${product.oldPrice}
            </span>
          )}

          {product.discount && (
            <span className="text-red-500 font-medium">
              {product.discount}% OFF
            </span>
          )}
        </div>

        <p className="mb-2">⭐ {product.rating} / 5</p>

        <p className="text-sm text-gray-500">
          Added on: {new Date(product.createdAt).toLocaleDateString()}
        </p>
        {/* <p>{product.description}</p> */}
      </div>
    </div>
  );
};

export default ProductDetails;
