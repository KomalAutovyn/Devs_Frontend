import React, { useState } from "react";
import { Button } from "@/components/ui/button";

const FileViewer = ({ fileLink, celldata }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalFileLink, setModalFileLink] = useState("");

  const isImage = (url) => /\.(jpg|jpeg|png|gif)$/i.test(url);
  const isPdf = (url) => /\.pdf$/i.test(url);

  const openModal = (link) => {
    setModalFileLink(link);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalFileLink("");
  };

  return (
    <div>
      {isModalOpen && (
        <div className="absolute inset-0 bg-blue-500 bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50">
          {/* Modal close button */}
          <button
            className="absolute top-2 right-2 bg-red-500 text-xl font-semibold dark:text-white text-black rounded-full w-12 h-12 flex items-center justify-center"
            onClick={closeModal}
          >
            &times;
          </button>

          {/* Modal content */}
          <div className="relative bg-white p-4 rounded shadow-lg w-4/5 h-4/5 overflow-auto mx-auto">
            {isImage(modalFileLink) ? (
              <img
                src={modalFileLink}
                alt="File Preview"
                className="max-w-full mx-auto max-h-full dark:text-white text-black"
              />
            ) : isPdf(modalFileLink) ? (
              <iframe
                src={modalFileLink}
                title="PDF Preview"
                className="w-full h-full mx-auto dark:text-white text-black"
                style={{ border: "none" }}
              ></iframe>
            ) : (
              <a href={modalFileLink} target="_blank" rel="noopener noreferrer">
                <Button variant={"update"}  className="mt-5 w-full">View File</Button>
              </a>
            )}
          </div>
        </div>
      )}

      {/* Conditional rendering based on file type */}
      {isImage(fileLink) ? (
        <a
          href="#"
          className="font-medium text-primary dark:text-primary capitalize  hover:underline"
          onClick={() => openModal(fileLink)}
        >
          <Button variant={"update"} className="mt-5 w-full">View Image</Button>
        </a>
      ) : isPdf(fileLink) ? (
        <a
          href="#"
          className="font-medium text-primary dark:text-primary capitalize  hover:underline"
          onClick={() => openModal(fileLink)}
        >
          <Button variant={"update"} className="mt-5 w-full">View PDF</Button>
        </a>
      ) : (
        celldata
      )}
    </div>
  );
};
export default FileViewer;
