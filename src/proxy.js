import middleware from "next-auth/middleware";

// Is tarah explicitly default export karne se Next 16 ka error chala jayega
export default middleware;

export const config = {
  matcher: ["/dashboard/:path*", "/api/upload/:path*"], 
};