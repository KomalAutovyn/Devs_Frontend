"use client"
import React, { useState } from "react";

const ProfileImageUploader = ({ filechange, name, title }) => {
  const [showOptions, setShowOptions] = useState(false);

  const handleOptionClick = (option) => {
    setShowOptions(false); // Hide the options tooltip
    if (option === "camera") {
      document.getElementById("cameraInput").click();
    } else if (option === "gallery") {
      document.getElementById("galleryInput").click();
    }
  };
  const [fileName, setFileName] = useState(""); // State for file name

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name); // Set file name
      filechange(e);
    }
  };
  return (
    <div className="relative">
      <label className="block mb-1 text-sm font-medium">
        {title} :
      </label>

      <button
        type="button"
        onClick={() => setShowOptions(!showOptions)}
        className="border-0 px-1.5 py-1.5 h-9 bg-white dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
      >
        {fileName ? fileName : "No file chosen"}
      </button>

      {showOptions && (
        <div className="absolute bg-white dark:bg-dark shadow-lg rounded-lg p-3 mt-2 z-10">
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

      {/* Hidden file inputs */}
      <input
        type="file"
        name={name}
        id="cameraInput"
        accept="image/*"
        capture="user" // Opens the camera directly
        className="hidden"
        onChange={(e) => handleFileChange(e)}
      />

      <input
        name={name}
        type="file"
        id="galleryInput"
        accept="image/png, image/jpeg, image/jpg"
        className="hidden"
        onChange={(e) => handleFileChange(e)}
      />
    </div>
  );
};

export default ProfileImageUploader;
