"use client";

import { useState } from "react";
import { UploadCloud, File, X, Loader2 } from "lucide-react";

export default function FileUploader({ onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    setMessage("");
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]); 
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setMessage("");
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]); 
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setIsUploading(true);
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("file", file);                        
      formData.append("fileName", file.name);               
      formData.append("fileSize", file.size.toString());    

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Upload failed");

      setMessage("File encrypted and saved in Cipher Shell! ✅");
      setFile(null);
      if (onUploadSuccess) onUploadSuccess();

    } catch (error) {
      setMessage("Error: " + error.message);
    } finally {
      setIsUploading(false);
    }
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / 1024 / 1024).toFixed(2) + " MB";
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-4 md:p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_0_20px_rgba(59,130,246,0.2)]">
      <div className="flex flex-col items-center justify-center w-full">
        {!file ? (
          <label
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="flex flex-col items-center justify-center w-full h-36 md:h-48 border-2 border-dashed border-purple-500/50 rounded-xl cursor-pointer hover:bg-purple-500/10 transition-all group px-2 text-center"
          >
            <div className="flex flex-col items-center justify-center pt-4 md:pt-5 pb-5 md:pb-6 pointer-events-none">
              <UploadCloud className="w-10 h-10 md:w-12 md:h-12 text-purple-400 group-hover:text-purple-300 mb-2 md:mb-3" />
              <p className="mb-1 md:mb-2 text-xs md:text-sm text-gray-300">
                <span className="font-semibold text-purple-400">Click to upload</span> or drag and drop
              </p>
              <p className="text-[10px] md:text-xs text-gray-500">Any file format supported</p>
            </div>
            <input type="file" className="hidden" onChange={handleFileChange} />
          </label>
        ) : (
          <div className="w-full p-3 md:p-4 border border-blue-500/50 rounded-xl bg-blue-500/10 flex items-center justify-between">
            <div className="flex items-center space-x-2 md:space-x-3 overflow-hidden pr-2">
              <File className="w-6 h-6 md:w-8 md:h-8 text-blue-400 flex-shrink-0" />
              <div className="truncate min-w-0">
                <p className="text-xs md:text-sm font-medium text-gray-200 truncate">{file.name}</p>
                <p className="text-[10px] md:text-xs text-gray-400">{formatSize(file.size)}</p>
              </div>
            </div>
            <button
              onClick={() => setFile(null)}
              className="p-1.5 md:p-2 text-gray-400 hover:text-red-400 transition flex-shrink-0"
              disabled={isUploading}
            >
              <X className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          </div>
        )}

        {file && (
          <button
            onClick={handleUpload}
            disabled={isUploading}
            className="mt-3 md:mt-4 w-full py-2.5 md:py-3 px-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-lg text-sm md:text-base font-semibold text-white shadow-[0_0_15px_rgba(168,85,247,0.4)] transition-all flex justify-center items-center disabled:opacity-50"
          >
            {isUploading ? (
              <>
                <Loader2 className="w-4 h-4 md:w-5 md:h-5 animate-spin mr-2" /> Encrypting...
              </>
            ) : (
              "Encrypt & Save"
            )}
          </button>
        )}

        {message && (
          <p className={`mt-3 md:mt-4 text-xs md:text-sm font-medium text-center ${message.includes("Error") ? "text-red-400" : "text-green-400"}`}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
}




















// "use client";

// import { useState } from "react";
// import { UploadCloud, File, X, Loader2 } from "lucide-react";

// export default function FileUploader({ onUploadSuccess }) {
//   const [file, setFile] = useState(null);
//   const [isUploading, setIsUploading] = useState(false);
//   const [message, setMessage] = useState("");

//   const handleFileChange = (e) => {
//     setMessage("");
//     if (e.target.files && e.target.files.length > 0) {
//       setFile(e.target.files[0]); // ✅ FileList[0] — single File object
//     }
//   };

//   const handleDragOver = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setMessage("");
//     if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
//       setFile(e.dataTransfer.files[0]); // ✅ FileList[0]
//     }
//   };

//   const handleUpload = async () => {
//     if (!file) return;

//     setIsUploading(true);
//     setMessage("");

//     try {
//       const formData = new FormData();
//       formData.append("file", file);                        // ✅ File object
//       formData.append("fileName", file.name);               // ✅ Original naam
//       formData.append("fileSize", file.size.toString());    // ✅ Size

//       const res = await fetch("/api/upload", {
//         method: "POST",
//         body: formData,
//       });

//       const data = await res.json();

//       if (!res.ok) throw new Error(data.error || "Upload failed");

//       setMessage("File encrypted and saved! ✅");
//       setFile(null);
//       if (onUploadSuccess) onUploadSuccess();

//     } catch (error) {
//       setMessage("Error: " + error.message);
//     } finally {
//       setIsUploading(false);
//     }
//   };

//   const formatSize = (bytes) => {
//     if (bytes < 1024) return bytes + " B";
//     if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
//     return (bytes / 1024 / 1024).toFixed(2) + " MB";
//   };

//   return (
//     <div className="w-full max-w-2xl mx-auto p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_0_20px_rgba(59,130,246,0.2)]">
//       <div className="flex flex-col items-center justify-center w-full">
//         {!file ? (
//           <label
//             onDragOver={handleDragOver}
//             onDrop={handleDrop}
//             className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-purple-500/50 rounded-xl cursor-pointer hover:bg-purple-500/10 transition-all group"
//           >
//             <div className="flex flex-col items-center justify-center pt-5 pb-6 pointer-events-none">
//               <UploadCloud className="w-12 h-12 text-purple-400 group-hover:text-purple-300 mb-3" />
//               <p className="mb-2 text-sm text-gray-300">
//                 <span className="font-semibold text-purple-400">Click to upload</span> or drag and drop
//               </p>
//               <p className="text-xs text-gray-500">Any file format supported</p>
//             </div>
//             <input type="file" className="hidden" onChange={handleFileChange} />
//           </label>
//         ) : (
//           <div className="w-full p-4 border border-blue-500/50 rounded-xl bg-blue-500/10 flex items-center justify-between">
//             <div className="flex items-center space-x-3 overflow-hidden">
//               <File className="w-8 h-8 text-blue-400 flex-shrink-0" />
//               <div className="truncate">
//                 <p className="text-sm font-medium text-gray-200 truncate">{file.name}</p>
//                 <p className="text-xs text-gray-400">{formatSize(file.size)}</p>
//               </div>
//             </div>
//             <button
//               onClick={() => setFile(null)}
//               className="p-2 text-gray-400 hover:text-red-400 transition"
//               disabled={isUploading}
//             >
//               <X className="w-5 h-5" />
//             </button>
//           </div>
//         )}

//         {file && (
//           <button
//             onClick={handleUpload}
//             disabled={isUploading}
//             className="mt-4 w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-lg font-semibold text-white shadow-[0_0_15px_rgba(168,85,247,0.4)] transition-all flex justify-center items-center disabled:opacity-50"
//           >
//             {isUploading ? (
//               <>
//                 <Loader2 className="w-5 h-5 animate-spin mr-2" /> Encrypting & Uploading...
//               </>
//             ) : (
//               "Encrypt & Save to Vault"
//             )}
//           </button>
//         )}

//         {message && (
//           <p className={`mt-4 text-sm font-medium text-center ${message.includes("Error") ? "text-red-400" : "text-green-400"}`}>
//             {message}
//           </p>
//         )}
//       </div>
//     </div>
//   );
// }
