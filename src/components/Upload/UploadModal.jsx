import { useState, useRef } from "react";
import { AiOutlineClose, AiOutlineCloudUpload } from "react-icons/ai";
import { useApp } from "../../context/AppContext";

const UploadModal = ({ onClose }) => {
  const { user, addPost } = useApp();
  const [step, setStep] = useState(1); // 1: select, 2: preview, 3: details
  const [preview, setPreview] = useState(null);
  const [caption, setCaption] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef();

  const handleFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => { setPreview(e.target.result); setStep(2); };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) handleFile(file);
  };

  const handlePublish = () => {
    const newPost = {
      id: `p${Date.now()}`,
      userId: "u1",
      user: { username: user.username, avatar: user.avatar, name: user.name },
      image: preview,
      caption,
      likes: 0,
      comments: [],
      time: "Just now",
      liked: false,
      saved: false,
    };
    addPost(newPost);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-ig-dark-card rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-ig-border dark:border-ig-dark-border">
          <button onClick={onClose} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
            <AiOutlineClose size={20} />
          </button>
          <h2 className="font-semibold text-base">
            {step === 1 ? "Create new post" : step === 2 ? "Crop" : "New post"}
          </h2>
          {step === 2 && (
            <button onClick={() => setStep(3)} className="text-ig-blue font-semibold text-sm">
              Next
            </button>
          )}
          {step === 3 && (
            <button onClick={handlePublish} className="text-ig-blue font-semibold text-sm">
              Share
            </button>
          )}
          {step === 1 && <div className="w-8" />}
        </div>

        {/* Step 1: Upload */}
        {step === 1 && (
          <div
            className={`flex flex-col items-center justify-center py-20 px-8 cursor-pointer transition-colors ${
              dragOver ? "bg-blue-50 dark:bg-blue-900/20" : ""
            }`}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileRef.current.click()}
          >
            <AiOutlineCloudUpload size={64} className="text-gray-300 dark:text-gray-600 mb-4" />
            <p className="text-lg font-semibold mb-1">Drag photos and videos here</p>
            <p className="text-sm text-ig-gray mb-6">Share your moments with the world</p>
            <button className="bg-ig-blue text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-blue-600 transition-colors">
              Select from computer
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFile(e.target.files[0])}
            />
          </div>
        )}

        {/* Step 2: Preview */}
        {step === 2 && preview && (
          <div className="relative">
            <img src={preview} alt="Preview" className="w-full max-h-96 object-contain bg-black" />
          </div>
        )}

        {/* Step 3: Details */}
        {step === 3 && preview && (
          <div className="flex flex-col sm:flex-row">
            <img src={preview} alt="Preview" className="w-full sm:w-64 h-64 object-cover" />
            <div className="flex-1 p-4">
              <div className="flex items-center gap-2 mb-4">
                <img src={user.avatar} className="w-8 h-8 rounded-full object-cover" />
                <span className="text-sm font-semibold">{user.username}</span>
              </div>
              <textarea
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Write a caption..."
                className="w-full h-32 text-sm resize-none outline-none bg-transparent text-gray-800 dark:text-gray-200 placeholder-ig-gray"
                maxLength={2200}
              />
              <p className="text-xs text-ig-gray text-right">{caption.length}/2,200</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadModal;