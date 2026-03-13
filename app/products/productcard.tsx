interface ProductItem {
  id: number;
  title: string;
  price: number;
  image: string;
}

interface Props {
  product: ProductItem;
}

const ProductCard = ({ product }: Props) => {
  return (
    <div className="border p-3 rounded flex flex-col">
      <img
        src={product.image}
        alt={product.title}
        className="h-32 object-contain mb-2"
      />

      <h3 className="text-sm mb-2">
        {product.title.substring(0, 30)}...
      </h3>

      <div className="mt-auto flex justify-between items-center">
        <span className="text-blue-600 font-bold">
          ${product.price}
        </span>

        <button className="bg-purple-600 text-white px-3 py-1 rounded-full text-xs">
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;