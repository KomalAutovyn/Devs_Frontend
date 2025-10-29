
"use client";
import React, {
  useState,
  useRef,
  useImperativeHandle,
  forwardRef,
} from "react";

const ProfileImageUploader = forwardRef(({ filechange, name, title }, ref) => {
  const [showOptions, setShowOptions] = useState(false);
  const [fileName, setFileName] = useState("");
  const [showCamera, setShowCamera] = useState(false);
  const [previewUrl, setPreviewUrl] = useState("");
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const fileInputRef = useRef(null);

  // Expose internal ref to parent via forwardRef
  useImperativeHandle(ref, () => ({
    clearFile: () => {
      setFileName("");
      setPreviewUrl("");
    },
    clickFileInput: () => {
      fileInputRef.current?.click();
    },
  }));

  // ... (keep rest of your logic as is)

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        streamRef.current = stream;
      }
    } catch (err) {
      alert("Camera not accessible");
    }
  };

  const stopCamera = () => {
    const stream = streamRef.current;
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
    }
    setShowCamera(false);
  };

  const handleOptionClick = (option) => {
    setShowOptions(false);
    if (option === "camera") {
      if (/Mobi|Android/i.test(navigator.userAgent)) {
        document.getElementById("mobileCameraInput").click();
      } else {
        setShowCamera(true);
        startCamera();
      }
    } else if (option === "gallery") {
      fileInputRef.current.click();
    }
  };

  const handleCapture = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    const context = canvas.getContext("2d");
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob(
      (blob) => {
        const file = new File([blob], "captured-image.jpg", {
          type: "image/jpeg",
        });
        const event = {
          target: {
            name,
            files: [file],
          },
        };
        setFileName(file.name);
        setPreviewUrl(URL.createObjectURL(file));
        filechange(event);
        stopCamera();
      },
      "image/jpeg"
    );
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
      setPreviewUrl(URL.createObjectURL(file));
      filechange(e);
    }
  };

  const handleRemove = () => {
    setFileName("");
    setPreviewUrl("");
    filechange({
      target: {
        name,
        files: [],
      },
    });
  };

  return (
    <div className="relative w-full">
      <label className="block mb-1 text-sm font-medium">{title} :</label>

      <button
        type="button"
        onClick={() => setShowOptions(!showOptions)}
        className="border px-3 py-2 rounded bg-white dark:bg-input text-sm shadow w-full text-left"
      >
        {fileName || "No file chosen"}
      </button>

      {showOptions && (
        <div className="absolute bg-white dark:bg-dark shadow-lg rounded-lg p-3 mt-2 z-10 w-full">
          <button
            onClick={() => handleOptionClick("camera")}
            className="block w-full text-left px-3 py-2 text-sm hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
          >
            Use Camera
          </button>
          <button
            onClick={() => handleOptionClick("gallery")}
            className="block w-full text-left px-3 py-2 text-sm hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
          >
            Select from Gallery
          </button>
        </div>
      )}

      {previewUrl && (
        <div className="mt-3 flex flex-col gap-2 items-start">
          <div className="flex gap-3">
            <button
              onClick={() => setShowPreviewModal(true)}
              className="text-blue-600 text-sm underline"
            >
              View Full Image
            </button>
            <button
              onClick={handleRemove}
              className="text-red-600 text-sm underline"
            >
              Remove Image
            </button>
          </div>
        </div>
      )}

      {showPreviewModal && previewUrl && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50">
          <div className="relative bg-white p-4 rounded shadow-lg max-w-[90%] max-h-[90%]">
            <img
              src={previewUrl}
              alt="Full Preview"
              className="max-w-full max-h-[80vh] object-contain"
            />
            <button
              onClick={() => setShowPreviewModal(false)}
              className="absolute top-4 right-2 bg-exit text-black font-medium px-3 py-1 rounded"
            >
              X
            </button>
          </div>
        </div>
      )}

      <input
        type="file"
        accept="image/*"
        capture="environment"
        name={name}
        id="mobileCameraInput"
        className="hidden"
        onChange={handleFileChange}
      />
      <input
        type="file"
        accept="image/*"
        name={name}
        ref={fileInputRef}
        className="hidden"
        onChange={handleFileChange}
      />

      {showCamera && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-70 flex items-center justify-center">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg w-[350px]">
            <video ref={videoRef} className="w-full h-64 rounded mb-3" />
            <canvas ref={canvasRef} className="hidden" width="640" height="480" />
            <div className="flex justify-between">
              <button
                onClick={handleCapture}
                className="bg-blue-600 text-black font-bold px-4 py-2 rounded hover:bg-blue-700"
              >
                Capture
              </button>
              <button
                onClick={stopCamera}
                className="bg-red-500 text-black font-bold px-4 py-2 rounded hover:bg-red-600"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

// Optional display name for better debugging
// ProfileImageUploader.displayName = "ProfileImageUploader";

export default ProfileImageUploader;
