import { useCart } from "../context/CartContext";

export default function CartItem({ item }) {
  const { increaseQty, decreaseQty, removeFromCart } = useCart();

  return (
    <div className="flex gap-4 items-center bg-white p-4 rounded-lg shadow-sm">
      <img
        src={item.image}
        alt={item.title}
        className="w-20 h-20 object-contain"
      />

      <div className="flex-1">
        <h3 className="text-sm font-semibold">{item.title}</h3>
        <p className="text-slate-500 text-sm">${item.price}</p>

        <div className="flex items-center gap-3 mt-2">
          <button
            onClick={() => decreaseQty(item.id)}
            className="px-2 border rounded"
          >
            −
          </button>
          <span>{item.quantity}</span>
          <button
            onClick={() => increaseQty(item.id)}
            className="px-2 border rounded"
          >
            +
          </button>
        </div>
      </div>

      <button
        onClick={() => removeFromCart(item.id)}
        className="text-red-500 text-sm"
      >
        Remove
      </button>
    </div>
  );
}
