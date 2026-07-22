import { Link } from "react-router-dom";

const Dashboard = () => {
  const cards = [
    {
      title: "Products",
      description: "Manage all products",
      link: "/admin/products",
      icon: "📦",
      color: "bg-blue-600",
    },
    {
      title: "Categories",
      description: "Manage product categories",
      link: "/admin/categories",
      icon: "📂",
      color: "bg-green-600",
    },
    {
      title: "Orders",
      description: "View customer orders",
      link: "/admin/orders",
      icon: "🛒",
      color: "bg-purple-600",
    },
  ];

  return (
    <div className="container mx-auto py-10 px-4">

      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-800">
          Admin Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome to your E-Commerce administration panel.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {cards.map((card) => (
          <Link
            key={card.title}
            to={card.link}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
          >
            <div className={`${card.color} p-6 text-white`}>
              <div className="text-5xl">
                {card.icon}
              </div>

              <h2 className="text-2xl font-bold mt-4">
                {card.title}
              </h2>
            </div>

            <div className="p-6">
              <p className="text-gray-600">
                {card.description}
              </p>

              <div className="mt-5 text-blue-600 font-semibold">
                Manage →
              </div>
            </div>
          </Link>
        ))}

      </div>

    </div>
  );
};

export default Dashboard;