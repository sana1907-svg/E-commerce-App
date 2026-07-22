import { Navigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";

const ADMIN_ID = "user_3GqmLOSnWyIO5SwQ0xnsKyyHclC";

type Props = {
  children: React.ReactNode;
};

const AdminRoute = ({ children }: Props) => {
  const { isLoaded, user } = useUser();

  if (!isLoaded) {
    return (
      <div className="text-center mt-10 text-xl">
        Loading...
      </div>
    );
  }

  if (!user || user.id !== ADMIN_ID) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default AdminRoute;