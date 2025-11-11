// import { useState } from "react";
// import { Login } from "./pages/login";
// import { Register } from "./pages/register";
// import { SellerDashboard } from "./components/SellerDashboard";
// import { BuyerMenu } from "./components/BuyerMenu";
// import { ShoppingCart } from "./components/ShoppingCart";
// import { Button } from "./components/ui/button";
// import {
//   ShoppingCart as CartIcon,
//   LogOut,
//   LayoutDashboard,
//   Menu,
// } from "lucide-react";

// export default function App() {
//   const [currentView, setCurrentView] = useState("login");
//   const [user, setUser] = useState(null);
//   const [cart, setCart] = useState([]);
//   const [showCart, setShowCart] = useState(false);

//   const handleLogin = (email, password, role) => {
//     // Mock login
//     const mockUser = {
//       id: "1",
//       email,
//       role,
//       name: email.split("@")[0],
//     };
//     setUser(mockUser);
//     setCurrentView(role === "seller" ? "seller-dashboard" : "buyer-menu");
//   };

//   const handleRegister = (email, password, role) => {
//     // Mock register
//     const mockUser = {
//       id: "1",
//       email,
//       role,
//       name: email.split("@")[0],
//     };
//     setUser(mockUser);
//     setCurrentView(role === "seller" ? "seller-dashboard" : "buyer-menu");
//   };

//   const handleLogout = () => {
//     setUser(null);
//     setCart([]);
//     setShowCart(false);
//     setCurrentView("login");
//   };

//   const addToCart = (item) => {
//     setCart((prevCart) => {
//       const existingItem = prevCart.find((cartItem) => cartItem.id === item.id);
//       if (existingItem) {
//         return prevCart.map((cartItem) =>
//           cartItem.id === item.id
//             ? { ...cartItem, quantity: cartItem.quantity + 1 }
//             : cartItem
//         );
//       }
//       return [...prevCart, { ...item, quantity: 1 }];
//     });
//   };

//   const updateCartQuantity = (id, quantity) => {
//     if (quantity <= 0) {
//       setCart((prevCart) => prevCart.filter((item) => item.id !== id));
//     } else {
//       setCart((prevCart) =>
//         prevCart.map((item) => (item.id === id ? { ...item, quantity } : item))
//       );
//     }
//   };

//   const removeFromCart = (id) => {
//     setCart((prevCart) => prevCart.filter((item) => item.id !== id));
//   };

//   const clearCart = () => {
//     setCart([]);
//   };

//   const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

//   if (!user) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50">
//         {currentView === "login" ? (
//           <Login
//             onLogin={handleLogin}
//             onSwitchToRegister={() => setCurrentView("register")}
//           />
//         ) : (
//           <Register
//             onRegister={handleRegister}
//             onSwitchToLogin={() => setCurrentView("login")}
//           />
//         )}
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Header */}
//       <header className="bg-white border-b sticky top-0 z-40">
//         <div className="container mx-auto px-4 py-4">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-2">
//               <Menu className="size-6 text-orange-600" />
//               <h1 className="text-orange-600">FoodHub</h1>
//             </div>

//             <div className="flex items-center gap-4">
//               {user.role === "buyer" && (
//                 <Button
//                   variant="ghost"
//                   size="sm"
//                   className="relative"
//                   onClick={() => setShowCart(!showCart)}>
//                   <CartIcon className="size-5" />
//                   {cartItemCount > 0 && (
//                     <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-xs rounded-full size-5 flex items-center justify-center">
//                       {cartItemCount}
//                     </span>
//                   )}
//                 </Button>
//               )}

//               <div className="flex items-center gap-2">
//                 <div className="text-right">
//                   <p className="text-sm text-gray-600">{user.name}</p>
//                   <p className="text-xs text-gray-400 capitalize">
//                     {user.role}
//                   </p>
//                 </div>
//               </div>

//               <Button variant="outline" size="sm" onClick={handleLogout}>
//                 <LogOut className="size-4 mr-2" />
//                 Logout
//               </Button>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* Main Content */}
//       <main className="container mx-auto px-4 py-8">
//         {user.role === "seller" ? (
//           <SellerDashboard />
//         ) : (
//           <div className="grid lg:grid-cols-3 gap-6">
//             <div className="lg:col-span-2">
//               <BuyerMenu onAddToCart={addToCart} />
//             </div>
//             <div className="lg:col-span-1">
//               <div className="sticky top-24">
//                 <ShoppingCart
//                   items={cart}
//                   onUpdateQuantity={updateCartQuantity}
//                   onRemoveItem={removeFromCart}
//                   onClearCart={clearCart}
//                   isVisible={showCart || cart.length > 0}
//                 />
//               </div>
//             </div>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }

import { useState } from "react";
import { Login } from "./pages/login";
import { Register } from "./pages/register";

export default function App() {
  const [currentView, setCurrentView] = useState("login");
  const [user, setUser] = useState(null);

  const handleLogin = (email, password, role) => {
    // Mock login
    setUser({ email, role });
  };

  const handleRegister = (email, password, role) => {
    // Mock register
    setUser({ email, role });
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 flex items-center justify-center">
        {currentView === "login" ? (
          <Login
            onLogin={handleLogin}
            onSwitchToRegister={() => setCurrentView("register")}
          />
        ) : (
          <Register
            onRegister={handleRegister}
            onSwitchToLogin={() => setCurrentView("login")}
          />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <h1 className="text-2xl">Welcome, {user.email}</h1>
      <button
        className="mt-4 px-4 py-2 bg-orange-600 text-white rounded"
        onClick={() => setUser(null)}>
        Logout
      </button>
    </div>
  );
}
