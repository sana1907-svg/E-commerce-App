import { Link } from "react-router-dom";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";
import { useCartStore } from "../../store/cart.store";
import { useUser } from "@clerk/clerk-react";

const Navbar = () => {
  const { user } = useUser();
     const ADMIN_ID = "user_3GqmLOSnWyIO5SwQ0xnsKyyHclC";

  const items = useCartStore((state) => state.items);

  const cartCount = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-600 shadow-lg">
      <div className="container mx-auto flex justify-between items-center h-16 px-4">

        <Link
          to="/"
          className="text-2xl font-bold"
        >
          E-Commerce
        </Link>

        <div className="flex items-center gap-6">

          <Link to="/">Home</Link>

          <Link to="/products">Products</Link>

          <Link to="/cart" className="relative">
            Cart

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-4 bg-red-600 text-white text-xs rounded-full px-2 py-0.5">
                {cartCount}
              </span>
            )}
          </Link>

          <SignedIn>
            {user?.id === ADMIN_ID && (
             <Link
               to="/admin"
               className="font-semibold hover:text-gray-200"
             >
               Admin
             </Link>
            )}
          </SignedIn>

          <SignedOut>
            <SignInButton mode="modal">
              <button className="bg-white text-purple-700 px-5 py-2 rounded-xl font-semibold hover:bg-purple-50
              transition duration-300 ">

                Sign In
              </button>
            </SignInButton>
          </SignedOut>

          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;