import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";

export default function Cart() {
  const { cart, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="pt-28 min-h-screen flex justify-center items-center text-slate-500">
        Your cart is empty 🛒
      </div>
    );
  }

  return (
    <div className="pt-28 min-h-screen bg-slate-100">
      <div className="max-w-5xl mx-auto px-6 pb-20">
        <h1 className="text-2xl font-semibold mb-8">Your Cart</h1>

        <div className="space-y-4">
          {cart.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-10 flex justify-between items-center bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-xl font-semibold">
            Total: ${totalPrice.toFixed(2)}
          </h2>
          {/* <button className="bg-indigo-700 text-white px-6 py-3 rounded-md hover:bg-indigo-800">
            Checkout
          </button> */}
        </div>
      </div>
    </div>
  );
}
