import React, { useState } from 'react';

const FileViewer = ({ fileLink, celldata }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalFileLink, setModalFileLink] = useState('');

  const isImage = (url) => /\.(jpg|jpeg|png|gif)$/i.test(url);
  const isPdf = (url) => /\.pdf$/i.test(url);

  const openModal = (link) => {
    setModalFileLink(link);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalFileLink('');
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
              <img src={modalFileLink} alt="File Preview" className="max-w-full mx-auto max-h-full dark:text-white text-black" />
            ) : isPdf(modalFileLink) ? (
              <iframe
                src={modalFileLink}
                title="PDF Preview"
                className="w-full h-full mx-auto dark:text-white text-black"
                style={{ border: 'none' }}
              ></iframe>
            ) : (
              <a href={modalFileLink} target="_blank" rel="noopener noreferrer">
                <span>View File</span>
              </a>
            )}
          </div>
        </div>
      )}

      {/* Conditional rendering based on file type */}
      {isImage(fileLink) ? (
        <a href="#" className="font-medium text-primary dark:text-primary capitalize  hover:underline" onClick={() => openModal(fileLink)}>View Image</a>
      ) : isPdf(fileLink) ? (
        <a href="#" className="font-medium text-primary dark:text-primary capitalize  hover:underline" onClick={() => openModal(fileLink)}>View PDF</a>
      ) : fileLink == "https://erp.autovyn.com/backend/fetch?filePath=" ? (
        <></>
      ) : (celldata)}
    </div>
  )
};
export default FileViewer;
