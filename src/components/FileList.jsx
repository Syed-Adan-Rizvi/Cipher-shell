"use client";

import { useState } from "react";
import { Eye, ShieldAlert, Trash2, Download, Loader2 } from "lucide-react";

export default function FileList({ files, fetchFiles }) {
  const [loadingId, setLoadingId] = useState(null); 

  const handleDownload = async (id, originalName, mode = "decrypt") => {
    setLoadingId(id + mode);
    try {
      const res = await fetch(`/api/decrypt?id=${id}&mode=${mode}`);

      if (!res.ok) {
        const data = await res.json();
        alert("Error: " + (data.error || "Download failed"));
        return;
      }

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = mode === "raw" ? `encrypted_${originalName}.enc` : originalName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);

    } catch (err) {
      alert("Download failed: " + err.message);
    } finally {
      setLoadingId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to permanently delete this file from the shell?")) return;
    setLoadingId(id + "delete");
    try {
      const res = await fetch(`/api/files?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (res.ok) {
        fetchFiles();
      } else {
        alert("Error: " + (data.error || "Delete failed"));
      }
    } catch (err) {
      alert("Failed to delete file");
    } finally {
      setLoadingId(null);
    }
  };

  const formatSize = (bytes) => {
    if (!bytes) return "—";
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / 1024 / 1024).toFixed(2) + " MB";
  };

  if (files.length === 0) {
    return (
      <div className="text-center py-10 md:py-12 border border-white/5 bg-white/5 rounded-2xl backdrop-blur-md mx-2 md:mx-0">
        <ShieldAlert className="w-10 h-10 md:w-12 md:h-12 text-gray-500 mx-auto mb-2 md:mb-3" />
        <p className="text-sm md:text-base text-gray-400 px-4">Your secure shell is empty. Upload a file to lock it.</p>
      </div>
    );
  }

  return (
    <div className="w-full rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-xl overflow-hidden">
      {/* overflow-x-auto is the key for mobile tables */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="bg-white/10 text-purple-300 uppercase text-[10px] md:text-xs tracking-wider font-semibold">
              <th className="p-3 md:p-4 whitespace-nowrap">File Name</th>
              <th className="p-3 md:p-4 whitespace-nowrap">Size</th>
              <th className="p-3 md:p-4 whitespace-nowrap">Status</th>
              <th className="p-3 md:p-4 text-right whitespace-nowrap">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-gray-200 text-xs md:text-sm">
            {files.map((file) => (
              <tr key={file._id} className="hover:bg-white/5 transition-colors">

                <td className="p-3 md:p-4 font-medium truncate max-w-[150px] md:max-w-xs" title={file.originalName}>
                  {file.originalName}
                </td>

                <td className="p-3 md:p-4 text-gray-400 whitespace-nowrap">{formatSize(file.fileSize)}</td>

                <td className="p-3 md:p-4 whitespace-nowrap">
                  <span className="px-2 py-1 bg-green-500/20 text-green-400 border border-green-500/30 rounded-md text-[10px] md:text-xs font-semibold">
                    AES-256 Protected
                  </span>
                </td>

                <td className="p-3 md:p-4 text-right space-x-1.5 md:space-x-2 whitespace-nowrap">
                  <button
                    onClick={() => handleDownload(file._id, file.originalName, "decrypt")}
                    disabled={!!loadingId}
                    className="p-1.5 md:p-2 bg-purple-600/30 hover:bg-purple-600/60 text-purple-300 rounded-lg transition disabled:opacity-50 inline-flex items-center"
                    title="Decrypt & Download"
                  >
                    {loadingId === file._id + "decrypt" ? (
                      <Loader2 className="w-3.5 h-3.5 md:w-4 md:h-4 animate-spin md:mr-1" />
                    ) : (
                      <Eye className="w-3.5 h-3.5 md:w-4 md:h-4 md:mr-1" />
                    )}
                    <span className="hidden md:inline">View/Decrypt</span>
                  </button>

                  <button
                    onClick={() => handleDownload(file._id, file.originalName, "raw")}
                    disabled={!!loadingId}
                    className="p-1.5 md:p-2 bg-blue-600/30 hover:bg-blue-600/60 text-blue-300 rounded-lg transition disabled:opacity-50 inline-flex items-center"
                    title="Download Raw Encrypted File"
                  >
                    {loadingId === file._id + "raw" ? (
                      <Loader2 className="w-3.5 h-3.5 md:w-4 md:h-4 animate-spin" />
                    ) : (
                      <Download className="w-3.5 h-3.5 md:w-4 md:h-4" />
                    )}
                  </button>

                  <button
                    onClick={() => handleDelete(file._id)}
                    disabled={!!loadingId}
                    className="p-1.5 md:p-2 bg-red-600/20 hover:bg-red-600/50 text-red-400 rounded-lg transition disabled:opacity-50 inline-flex items-center"
                    title="Delete File"
                  >
                    {loadingId === file._id + "delete" ? (
                      <Loader2 className="w-3.5 h-3.5 md:w-4 md:h-4 animate-spin" />
                    ) : (
                      <Trash2 className="w-3.5 h-3.5 md:w-4 md:h-4" />
                    )}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}














// "use client";

// import { useState } from "react";
// import { Eye, ShieldAlert, Trash2, Download, Loader2 } from "lucide-react";

// export default function FileList({ files, fetchFiles }) {
//   const [loadingId, setLoadingId] = useState(null); // kaun si file download ho rahi hai

//   const handleDownload = async (id, originalName, mode = "decrypt") => {
//     setLoadingId(id + mode);
//     try {
//       const res = await fetch(`/api/decrypt?id=${id}&mode=${mode}`);

//       if (!res.ok) {
//         const data = await res.json();
//         alert("Error: " + (data.error || "Download failed"));
//         return;
//       }

//       // Blob se file download
//       const blob = await res.blob();
//       const url = window.URL.createObjectURL(blob);
//       const a = document.createElement("a");
//       a.href = url;
//       // Raw mode mein .enc extension, decrypt mein original naam
//       a.download = mode === "raw" ? `encrypted_${originalName}.enc` : originalName;
//       document.body.appendChild(a);
//       a.click();
//       a.remove();
//       window.URL.revokeObjectURL(url);

//     } catch (err) {
//       alert("Download failed: " + err.message);
//     } finally {
//       setLoadingId(null);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!confirm("Are you sure you want to permanently delete this file from the vault?")) return;
//     setLoadingId(id + "delete");
//     try {
//       const res = await fetch(`/api/files?id=${id}`, { method: "DELETE" });
//       const data = await res.json();
//       if (res.ok) {
//         fetchFiles();
//       } else {
//         alert("Error: " + (data.error || "Delete failed"));
//       }
//     } catch (err) {
//       alert("Failed to delete file");
//     } finally {
//       setLoadingId(null);
//     }
//   };

//   const formatSize = (bytes) => {
//     if (!bytes) return "—";
//     if (bytes < 1024) return bytes + " B";
//     if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
//     return (bytes / 1024 / 1024).toFixed(2) + " MB";
//   };

//   if (files.length === 0) {
//     return (
//       <div className="text-center py-12 border border-white/5 bg-white/5 rounded-2xl backdrop-blur-md">
//         <ShieldAlert className="w-12 h-12 text-gray-500 mx-auto mb-3" />
//         <p className="text-gray-400">Your secure vault is empty. Upload a file to lock it.</p>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-xl">
//       <table className="w-full text-left border-collapse">
//         <thead>
//           <tr className="bg-white/10 text-purple-300 uppercase text-xs tracking-wider font-semibold">
//             <th className="p-4">File Name</th>
//             <th className="p-4">Size</th>
//             <th className="p-4">Status</th>
//             <th className="p-4 text-right">Actions</th>
//           </tr>
//         </thead>
//         <tbody className="divide-y divide-white/5 text-gray-200 text-sm">
//           {files.map((file) => (
//             <tr key={file._id} className="hover:bg-white/5 transition-colors">

//               <td className="p-4 font-medium truncate max-w-xs">{file.originalName}</td>

//               <td className="p-4 text-gray-400">{formatSize(file.fileSize)}</td>

//               <td className="p-4">
//                 <span className="px-2 py-1 bg-green-500/20 text-green-400 border border-green-500/30 rounded-md text-xs font-semibold">
//                   AES-256 Protection
//                 </span>
//               </td>

//               <td className="p-4 text-right space-x-2">

//                 {/* Decrypt & Download */}
//                 <button
//                   onClick={() => handleDownload(file._id, file.originalName, "decrypt")}
//                   disabled={!!loadingId}
//                   className="p-2 bg-purple-600/30 hover:bg-purple-600/60 text-purple-300 rounded-lg transition disabled:opacity-50"
//                   title="Decrypt & Download"
//                 >
//                   {loadingId === file._id + "decrypt" ? (
//                     <Loader2 className="w-4 h-4 inline animate-spin mr-1" />
//                   ) : (
//                     <Eye className="w-4 h-4 inline mr-1" />
//                   )}
//                   View/Decrypt
//                 </button>

//                 {/* Raw Encrypted Download */}
//                 <button
//                   onClick={() => handleDownload(file._id, file.originalName, "raw")}
//                   disabled={!!loadingId}
//                   className="p-2 bg-blue-600/30 hover:bg-blue-600/60 text-blue-300 rounded-lg transition disabled:opacity-50"
//                   title="Download Raw Encrypted File"
//                 >
//                   {loadingId === file._id + "raw" ? (
//                     <Loader2 className="w-4 h-4 animate-spin" />
//                   ) : (
//                     <Download className="w-4 h-4" />
//                   )}
//                 </button>

//                 {/* Delete */}
//                 <button
//                   onClick={() => handleDelete(file._id)}
//                   disabled={!!loadingId}
//                   className="p-2 bg-red-600/20 hover:bg-red-600/50 text-red-400 rounded-lg transition disabled:opacity-50"
//                   title="Delete File"
//                 >
//                   {loadingId === file._id + "delete" ? (
//                     <Loader2 className="w-4 h-4 animate-spin" />
//                   ) : (
//                     <Trash2 className="w-4 h-4" />
//                   )}
//                 </button>

//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }
