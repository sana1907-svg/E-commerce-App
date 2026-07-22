import { SignedIn, SignedOut, SignInButton } from "@clerk/clerk-react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="container mx-auto py-20 px-6">

      <div className="text-center max-w-3xl mx-auto">

        <h1 className="text-5xl font-bold mb-6 
        bg-gradient-to-r from-indigo-600 to-purple-600 text-transparent bg-clip-text">
          Welcome to E-Commerce 🛍️
        </h1>

        <p className="text-gray-600 text-lg mb-10">
          <h1>Everything You Need , All in One Place .</h1> 
         <h2> Thousands of quality products carefully selected just for you.</h2>
        </p>

        <div className="flex justify-center gap-4">

          <Link
            to="/products"
            className="bg-indigo-600 text-white px-6 py-3 rounded-xl 
             hover:bg-indigo-700 transition duration-300 shadow-md"
          >
            Start Shopping 
          </Link>

          <SignedOut>
            <SignInButton mode="modal">
              <button className="border border-indigo-600 text-indigo-600 px-6 py-3 rounded-xl 
               hover:bg-indigo-50 transition duration-300">
                Sign In
              </button>
            </SignInButton>
          </SignedOut>

          <SignedIn>
            <Link
              to="/cart"
              className="border border-purple-600 text-purple-600 px-6 py-3 rounded-xl 
               hover:bg-purple-50 transition duration-300"

            >
              Go to Cart
            </Link>
          </SignedIn>
          
        </div>


        
      <section className="features">

        <div className="feature-card">
          🚚
          <h3>Fast Delivery</h3>
          <p>Quick and safe shipping.</p>
        </div>


        <div className="feature-card">
          🔒
          <h3>Secure Payment</h3>
          <p>Your payment is protected.</p>
        </div>


        <div className="feature-card">
          ⭐
          <h3>Best Quality</h3>
          <p>Premium products.</p>
        </div>


      </section>

      </div>

    </div>
  );
};

export default Home;