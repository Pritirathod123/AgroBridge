import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, MessageSquare, ShoppingCart, Store, LogOut } from "lucide-react";
import { useState } from "react";
import LiveChat from "@/components/LiveChat";
import BuyerManagement from "@/components/BuyerManagement";
import SellerManagement from "@/components/SellerManagement";

const Index = () => {
  const { signOut } = useAuth();
  const [activeNav, setActiveNav] = useState("Home");

  const navItems = [
    { name: "Home", icon: null },
    { name: "Live Chat", icon: MessageSquare },
    { name: "Buyer Management", icon: ShoppingCart },
    { name: "Seller Management", icon: Store },
  ];

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside className="w-64 bg-primary text-primary-foreground">
        <div className="p-6">
          <h1 className="text-2xl font-bold">AgroBridge</h1>
        </div>
        
        <nav className="px-3">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveNav(item.name)}
              className={`w-full text-left px-4 py-3 mb-1 rounded transition-colors flex items-center gap-3 ${
                activeNav === item.name
                  ? "bg-primary-foreground/20"
                  : "hover:bg-primary-foreground/10"
              }`}
            >
              {item.icon && <item.icon className="h-5 w-5" />}
              {item.name}
            </button>
          ))}
          
          <button
            onClick={signOut}
            className="w-full text-left px-4 py-3 mb-1 rounded transition-colors flex items-center gap-3 hover:bg-primary-foreground/10 mt-4"
          >
            <LogOut className="h-5 w-5" />
            Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {activeNav === "Home" && (
          <>
            <h2 className="text-3xl font-bold text-foreground mb-8">Dashboard Home</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-medium text-muted-foreground flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Total Buyers
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold text-primary">150</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-medium text-muted-foreground flex items-center gap-2">
                    <Store className="h-5 w-5" />
                    Total Sellers
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold text-accent">75</p>
                </CardContent>
              </Card>
            </div>
          </>
        )}
        
        {activeNav === "Live Chat" && <LiveChat />}
        {activeNav === "Buyer Management" && <BuyerManagement />}
        {activeNav === "Seller Management" && <SellerManagement />}
      </main>
    </div>
  );
};

export default Index;
