"use client"
import React, { useState } from "react";
import { Input, Tag, Button, Table, Select, DatePicker, Space, Spin } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import debounce from "lodash.debounce";

const { RangePicker } = DatePicker;

const SearchDocuments = () => {
    const [searchKeywords, setSearchKeywords] = useState([]);
    const [inputValue, setInputValue] = useState("");
    const [loading, setLoading] = useState(false);
    const [documents, setDocuments] = useState([]);
    const [filters, setFilters] = useState({ docType: "", uploadedBy: "", dateRange: [] });

    // Mock API call for search
    const fetchDocuments = async () => {
        setLoading(true);
        // Simulate an API call
        setTimeout(() => {
            setDocuments([
                {
                    key: 1,
                    originalName: "Document1.pdf",
                    docType: "PDF",
                    uploadedBy: "John Doe",
                    keywords: "finance,report",
                    uploadedAt: "2024-11-18",
                },
                {
                    key: 2,
                    originalName: "Document2.docx",
                    docType: "Word",
                    uploadedBy: "Jane Smith",
                    keywords: "legal,contract",
                    uploadedAt: "2024-11-17",
                },
            ]);
            setLoading(false);
        }, 1000);
    };

    // Handle keyword addition
    const addKeyword = () => {
        if (inputValue.trim() && !searchKeywords.includes(inputValue)) {
            setSearchKeywords([...searchKeywords, inputValue]);
            setInputValue("");
        }
    };

    // Handle keyword removal
    const removeKeyword = (removedKeyword) => {
        setSearchKeywords(searchKeywords.filter((keyword) => keyword !== removedKeyword));
    };

    // Debounce API call for dynamic suggestions
    const handleInputChange = debounce((value) => {
        setInputValue(value);
    }, 300);

    // Search handler
    const handleSearch = () => {
        fetchDocuments(); // Call your backend API here
    };

    // Table columns
    const columns = [
        {
            title: "File Name",
            dataIndex: "originalName",
            key: "originalName",
        },
        {
            title: "Document Type",
            dataIndex: "docType",
            key: "docType",
        },
        {
            title: "Uploaded By",
            dataIndex: "uploadedBy",
            key: "uploadedBy",
        },
        {
            title: "Keywords",
            dataIndex: "keywords",
            key: "keywords",
        },
        {
            title: "Uploaded Date",
            dataIndex: "uploadedAt",
            key: "uploadedAt",
        },
    ];

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Search Documents</h1>

            {/* Keyword Input */}
            <Space direction="vertical" className="w-full">
                <div className="flex flex-wrap items-center gap-2">
                    {searchKeywords.map((keyword) => (
                        <Tag
                            closable
                            key={keyword}
                            onClose={() => removeKeyword(keyword)}
                        >
                            {keyword}
                        </Tag>
                    ))}
                    <Input
                        placeholder="Add a keyword"
                        value={inputValue}
                        onChange={(e) => handleInputChange(e.target.value)}
                        onPressEnter={addKeyword}
                        style={{ width: "200px" }}
                    />
                    <Button onClick={addKeyword} type="primary">
                        Add
                    </Button>
                </div>

                {/* Filters */}
                <Space>
                    <Select
                        placeholder="Document Type"
                        style={{ width: 200 }}
                        onChange={(value) => setFilters({ ...filters, docType: value })}
                    >
                        <Select.Option value="PDF">PDF</Select.Option>
                        <Select.Option value="Word">Word</Select.Option>
                        <Select.Option value="Excel">Excel</Select.Option>
                    </Select>
                    <Input
                        placeholder="Uploaded By"
                        style={{ width: 200 }}
                        onChange={(e) => setFilters({ ...filters, uploadedBy: e.target.value })}
                    />
                    <RangePicker
                        onChange={(dates) => setFilters({ ...filters, dateRange: dates })}
                    />
                </Space>

                <Button
                    type="primary"
                    icon={<SearchOutlined />}
                    onClick={handleSearch}
                >
                    Search
                </Button>
            </Space>

            {/* Results Table */}
            <div className="mt-6">
                {loading ? (
                    <Spin size="large" />
                ) : (
                    <Table columns={columns} dataSource={documents} pagination={{ pageSize: 10 }} />
                )}
            </div>
        </div>
    );
};

export default SearchDocuments;

// import React, { useState } from "react";

// const DocumentSearch = () => {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [tags, setTags] = useState([]);
//   const [results, setResults] = useState([]);

//   const handleAddTag = () => {
//     if (searchTerm.trim() && !tags.includes(searchTerm)) {
//       setTags([...tags, searchTerm]);
//       setSearchTerm("");
//     }
//   };

//   const handleRemoveTag = (tag) => {
//     setTags(tags.filter((t) => t !== tag));
//   };

//   const handleSearch = async () => {
//     // Replace this with your API call
//     const fetchedResults = await mockSearchAPI(tags);
//     setResults(fetchedResults);
//   };

//   // Mock API Call for demonstration
//   const mockSearchAPI = async (keywords) => {
//     console.log("Searching for:", keywords);
//     return [
//       { id: 1, name: "Document1.pdf", keywords: ["invoice", "2023"] },
//       { id: 2, name: "Report2.docx", keywords: ["report", "finance"] },
//     ].filter((doc) =>
//       keywords.every((keyword) =>
//         doc.keywords.map((k) => k.toLowerCase()).includes(keyword.toLowerCase())
//       )
//     );
//   };

//   return (
//     <div className="min-h-screen bg-white dark:bg-[#090E34] text-gray-800 dark:text-white p-6">
//       <div className="max-w-2xl mx-auto">
//         <h1 className="text-2xl font-bold mb-4">Search Documents</h1>

//         {/* Tag Input */}
//         <div className="flex items-center gap-2 mb-4">
//           <input
//             type="text"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             placeholder="Enter keyword..."
//             className="flex-grow p-2 border rounded-md bg-gray-100 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary"
//           />
//           <button
//             onClick={handleAddTag}
//             className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primaryop transition"
//           >
//             Add Tag
//           </button>
//         </div>

//         {/* Tags Display */}
//         {tags.length > 0 && (
//           <div className="flex flex-wrap gap-2 mb-4">
//             {tags.map((tag, index) => (
//               <span
//                 key={index}
//                 className="inline-flex items-center px-3 py-1 bg-blue-100 dark:bg-blue-600 text-blue-800 dark:text-white rounded-full"
//               >
//                 {tag}
//                 <button
//                   className="ml-2 text-red-600 hover:text-red-800 dark:text-red-300 dark:hover:text-red-500"
//                   onClick={() => handleRemoveTag(tag)}
//                 >
//                   ×
//                 </button>
//               </span>
//             ))}
//           </div>
//         )}

//         {/* Search Button */}
//         <div className="text-right">
//           <button
//             onClick={handleSearch}
//             className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-500 transition"
//           >
//             Search
//           </button>
//         </div>

//         {/* Search Results */}
//         <div className="mt-6">
//           {results.length > 0 ? (
//             <ul className="space-y-4">
//               {results.map((doc) => (
//                 <li
//                   key={doc.id}
//                   className="p-4 border rounded-md bg-gray-100 dark:bg-gray-800"
//                 >
//                   <h3 className="text-lg font-semibold">{doc.name}</h3>
//                   <p className="text-sm text-gray-500 dark:text-gray-400">
//                     Keywords: {doc.keywords.join(", ")}
//                   </p>
//                 </li>
//               ))}
//             </ul>
//           ) : (
//             <p className="text-center text-gray-500 dark:text-gray-400">
//               No results found.
//             </p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DocumentSearch;

