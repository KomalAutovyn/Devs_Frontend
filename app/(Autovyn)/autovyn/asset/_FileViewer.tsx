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
        <div className="fixed inset-0 bg-blue-500 bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50">
          {/* Modal content */}
          <div className="relative bg-white p-4 rounded shadow-lg w-3/5 h-[500px] overflow-hidden mx-auto flex flex-col">
            {/* Close button */}
            <Button variant={"print"} className="w-1/4 absolute top-4 right-6 text-lg text-end" onClick={closeModal}>
              close
            </Button>


            {isImage(modalFileLink) ? (
              <img
                src={modalFileLink}
                alt="File Preview"
                className="w-full h-full object-contain dark:text-white text-black"
              />
            ) : isPdf(modalFileLink) ? (
              <iframe
                src={modalFileLink}
                title="PDF Preview"
                className="w-full h-full dark:text-white text-black"
                style={{ border: "none" }}
              ></iframe>
            ) : (
              <a href={modalFileLink} target="_blank" rel="noopener noreferrer">
                <Button variant={"update"} className="mt-5 w-full">
                  View File
                </Button>
              </a>
            )}
          </div>
        </div>
      )}

      {/* Conditional rendering based on file type */}
      {isImage(fileLink) ? (
        <a
          href="#"
          className="font-medium text-primary dark:text-primary capitalize hover:underline"
          onClick={() => openModal(fileLink)}
        >
          <Button variant={"update"} className="mt-5 w-full">View Image</Button>
        </a>
      ) : isPdf(fileLink) ? (
        <a
          href="#"
          className="font-medium text-primary dark:text-primary capitalize hover:underline"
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
