import Link from "next/link";
import { Shield, Lock, FileKey } from "lucide-react";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white relative overflow-hidden flex flex-col items-center justify-center px-4">
      {/* Background Neon Glows */}
      <div className="absolute top-1/4 left-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-purple-700/20 rounded-full blur-[80px] md:blur-[120px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-600/20 rounded-full blur-[80px] md:blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 text-center max-w-3xl w-full">
        <div className="flex justify-center mb-4 md:mb-6">
          <div className="p-4 md:p-5 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md shadow-[0_0_30px_rgba(168,85,247,0.3)]">
            <Shield className="w-12 h-12 md:w-16 md:h-16 text-purple-400" />
          </div>
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-4 md:mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-blue-300 to-purple-400">
          Cipher Shell
        </h1>
        
        <p className="text-base sm:text-lg md:text-xl text-gray-400 mb-8 md:mb-10 leading-relaxed max-w-2xl mx-auto px-2">
          Military-grade AES-256 encryption for your sensitive files. 
          Upload securely, access globally, and keep your data completely invisible to the outside world.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full px-4 sm:px-0">
          <Link 
            href="/signup" 
            className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-xl font-semibold text-white shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all flex justify-center items-center gap-2 hover:scale-105"
          >
            <Lock className="w-5 h-5" /> Create Your Vault
          </Link>
          
          <Link 
            href="/login" 
            className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/50 rounded-xl font-semibold text-gray-300 transition-all flex justify-center items-center gap-2 backdrop-blur-sm hover:scale-105"
          >
            <FileKey className="w-5 h-5" /> Access Existing Vault
          </Link>
        </div>
      </div>
      
      <div className="absolute bottom-4 md:bottom-6 text-gray-600 text-xs md:text-sm font-medium tracking-wide text-center w-full">
        CS-502 Data Encryption Project
      </div>
    </div>
  );
}


















// import Link from "next/link";
// import { Shield, Lock, FileKey } from "lucide-react";
// import { getServerSession } from "next-auth/next";
// import { authOptions } from "@/app/api/auth/[...nextauth]/route";
// import { redirect } from "next/navigation"; // Redirect import kiya

// // Dhyan rahe ke function ke shuru mein 'async' lagana lazmi hai
// export default async function HomePage() {
  
//   // 1. Check karo ke user login hai ya nahi
//   const session = await getServerSession(authOptions);

//   // 2. Agar login hai, toh direct dashboard bhej do (Landing page mat dikhao)
//   if (session) {
//     redirect("/dashboard");
//   }

//   // 3. Agar login nahi hai, toh ye khoobsurat Landing Page dikhao
//   return (
//     <div className="min-h-screen bg-gray-950 text-white relative overflow-hidden flex flex-col items-center justify-center">
//       {/* Background Neon Glows (Luminous Theme) */}
//       <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-700/20 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
//       <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>

//       {/* Hero Section */}
//       <div className="relative z-10 text-center max-w-3xl px-6">
//         {/* Main Icon */}
//         <div className="flex justify-center mb-6">
//           <div className="p-5 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md shadow-[0_0_30px_rgba(168,85,247,0.3)]">
//             <Shield className="w-16 h-16 text-purple-400" />
//           </div>
//         </div>
        
//         {/* Main Heading */}
//         <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-blue-300 to-purple-400">
//           Luminous Vault
//         </h1>
        
//         {/* Sub-heading / Description */}
//         <p className="text-lg md:text-xl text-gray-400 mb-10 leading-relaxed max-w-2xl mx-auto">
//           Military-grade AES-256 encryption for your sensitive files. 
//           Upload securely, access globally, and keep your data completely invisible to the outside world.
//         </p>

//         {/* Action Buttons */}
//         <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
//           <Link 
//             href="/signup" 
//             className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-xl font-semibold text-white shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all flex justify-center items-center gap-2 hover:scale-105"
//           >
//             <Lock className="w-5 h-5" /> Create Your Vault
//           </Link>
          
//           <Link 
//             href="/login" 
//             className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/50 rounded-xl font-semibold text-gray-300 transition-all flex justify-center items-center gap-2 backdrop-blur-sm hover:scale-105"
//           >
//             <FileKey className="w-5 h-5" /> Access Existing Vault
//           </Link>
//         </div>
//       </div>
      
//       {/* Footer Tag for Sir's Project */}
//       <div className="absolute bottom-6 text-gray-600 text-sm font-medium tracking-wide">
//         CS-502 Data Encryption Project
//       </div>
//     </div>
//   );
// }