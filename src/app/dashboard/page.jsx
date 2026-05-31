"use client";

import { useState, useEffect } from "react";
import { signOut, useSession } from "next-auth/react";
import { LogOut, ShieldCheck } from "lucide-react";
import FileUploader from "@/components/FileUploader";
import FileList from "@/components/FileList";

export default function Dashboard() {
  const { data: session } = useSession();
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFiles = async () => {
    try {
      const res = await fetch("/api/files");
      const data = await res.json();
      if (res.ok) setFiles(data.files);
    } catch (err) {
      console.error("Error loading files");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 text-white relative overflow-hidden pb-12">
      <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-purple-700/10 rounded-full blur-[100px] md:blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-600/10 rounded-full blur-[100px] md:blur-[150px] pointer-events-none"></div>

      <header className="border-b border-white/10 bg-black/20 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 md:py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-6 h-6 md:w-7 md:h-7 text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]" />
            <span className="text-lg md:text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-300">
              Cipher Shell
            </span>
          </div>
          <div className="flex items-center space-x-3 md:space-x-4">
            <span className="text-xs md:text-sm text-gray-400 hidden sm:inline truncate max-w-[150px] md:max-w-xs">
              User: {session?.user?.name}
            </span>
            <button
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="flex items-center space-x-1 px-3 py-1.5 md:px-4 md:py-2 bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/30 rounded-lg md:rounded-xl transition text-xs md:text-sm font-medium text-gray-300 hover:text-red-300"
            >
              <LogOut className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span className="hidden sm:inline">Lock Vault</span>
              <span className="sm:hidden">Lock</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 mt-6 md:mt-10 space-y-8 md:space-y-12 relative z-10">
        <section>
          <FileUploader onUploadSuccess={fetchFiles} />
        </section>

        <section className="space-y-4">
          <h2 className="text-lg md:text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-purple-300 to-blue-200">
            Your Encrypted Identity & Records
          </h2>
          {loading ? (
            <div className="text-center py-10 text-sm md:text-base text-gray-500">Decrypting dashboard layout...</div>
          ) : (
            <FileList files={files} fetchFiles={fetchFiles} />
          )}
        </section>
      </main>
    </div>
  );
}
















// "use client";

// import { useState, useEffect } from "react";
// import { signOut, useSession } from "next-auth/react";
// import { LogOut, ShieldCheck } from "lucide-react";
// import FileUploader from "@/components/FileUploader";
// import FileList from "@/components/FileList";

// export default function Dashboard() {
//   const { data: session } = useSession();
//   const [files, setFiles] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const fetchFiles = async () => {
//     try {
//       const res = await fetch("/api/files");
//       const data = await res.json();
//       if (res.ok) setFiles(data.files);
//     } catch (err) {
//       console.error("Error loading files");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchFiles();
//   }, []);

//   return (
//     <div className="min-h-screen bg-gray-950 text-white relative overflow-hidden pb-12">
//       {/* Background Neon Glows */}
//       <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-700/10 rounded-full blur-[150px] pointer-events-none"></div>
//       <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none"></div>

//       {/* Header */}
//       <header className="border-b border-white/10 bg-black/20 backdrop-blur-md sticky top-0 z-50">
//         <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
//           <div className="flex items-center space-x-2">
//             <ShieldCheck className="w-7 h-7 text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]" />
//             <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-300">
//               Luminous Vault
//             </span>
//           </div>
//           <div className="flex items-center space-x-4">
//             <span className="text-sm text-gray-400 hidden sm:inline">User: {session?.user?.name}</span>
//             <button
//               onClick={() => signOut({ callbackUrl: "/login" })}
//               className="flex items-center space-x-1 px-4 py-2 bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/30 rounded-xl transition text-sm font-medium text-gray-300 hover:text-red-300"
//             >
//               <LogOut className="w-4 h-4" />
//               <span>Lock Vault</span>
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* Main Content */}
//       <main className="max-w-6xl mx-auto px-4 mt-10 space-y-12 relative z-10">
//         {/* Section 1: Uploader */}
//         <section>
//           <FileUploader onUploadSuccess={fetchFiles} />
//         </section>

//         {/* Section 2: Vault Gallery */}
//         <section className="space-y-4">
//           <h2 className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-purple-300 to-blue-200">
//             Your Encrypted Identity & Records
//           </h2>
//           {loading ? (
//             <div className="text-center py-10 text-gray-500">Decrypting dashboard layout...</div>
//           ) : (
//             <FileList files={files} fetchFiles={fetchFiles} />
//           )}
//         </section>
//       </main>
//     </div>
//   );
// }