"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import HashloaderComponent from "@/components/Templates/hashloader";
import Swal from "sweetalert2";
import useExcelDownload from "@/app/hooks/excel-download";
import { CgSpinner } from "react-icons/cg";
import FselectMulti from "@/components/atoms/Fselectmulti";
import Eselect from "@/components/atoms/Eselect";
import Ainput from "@/components/atoms/Input";
import FileViewer from "@/components/atoms/FileviewerBank";
import { useToast } from "@/components/ui/use-toast";
import { Siren } from "lucide-react";
import { ok } from "assert";
import Select from "react-select";

function showSideAlert(message, type) {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    customClass: {
      container: "side-alert-container",
      popup: `side-alert-${type}`,
      title: "side-alert-title",
      icon: "side-alert-icon",
    },
  });

  Toast.fire({
    icon: type,
    title: message,
  });
}

function ModelForm() {
  const user = useCurrentUser();
  const { toast } = useToast();
  const [WhatsappDocMaster, setWhatsappDocMaster] = useState([]);
  const [selectedDocLabel, setSelectedDocLabel] = useState("");
  const [ModlMaster, setModlMaster] = useState([]);
  const [isClicked, setIsClicked] = useState(false);
  const [result, setresult] = useState([]);
  const [selectedMiscAdd1, setSelectedMiscAdd1] = useState(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [previewModelName, setPreviewModelName] = useState(null);
  const [selectedFiles, setSelectedFiles] = useState({});
  const [selectedModelFilter, setSelectedModelFilter] = useState("");

  const filteredModelsList = selectedModelFilter
    ? ModlMaster.filter((item) => item.Modl_Name === selectedModelFilter)
    : ModlMaster;

  const [other, setOther] = useState({
    WhatsDocMaster: null,
    Created_by: user?.name,
  });

  const findMaster = async () => {
    setIsClicked(true);
    const WhatsDocMasterValue = WhatsappDocMaster.filter(
      (item) => item.value == other.WhatsDocMaster
    );

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/findcarmodel`,
        {
          multi_loc: user?.branch,
          WhatsDocMaster:
            WhatsDocMasterValue.length > 0
              ? WhatsDocMasterValue[0].label
              : null,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response.data, "response.data.WhatsappDocMaster");
      setWhatsappDocMaster(response.data.Result.WhatsappDocMaster);
      setModlMaster(response.data.Result.ModlMaster);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
  };

  const handleInputChange1 = (name, value) => {
    if (name === "WhatsDocMaster") {
      // Get the full selected object from WhatsappDocMaster
      const selectedOption = WhatsappDocMaster.find(
        (opt) => opt.value === value
      );
      setSelectedDocLabel(selectedOption?.label); // <-- store label here
    }

    setOther((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // const copyToAll = () => {
  //   setIsClicked(true);

  //   const firstRow = selectedFiles[0];

  //   if (!firstRow) {
  //     showSideAlert("No data found in the first row to copy", "error");
  //     setIsClicked(false);
  //     return;
  //   }

  //   // Extract separately
  //   const firstFile = firstRow.file;
  //   const firstPreviewUrl = firstRow.previewUrl || "";
  //   const firstTextInput = firstRow.textInput || "";

  //   const newSelectedFiles = {};

  //   console.log(ModlMaster, "ModlMaster");
  //   console.log(selectedFiles, "selectedFiles");
  //   ModlMaster.forEach((model, i) => {
  //     newSelectedFiles[i] = {
  //       ...selectedFiles[i],
  //       // Copy file and previewUrl from first row
  //       file: firstFile,
  //       previewUrl: firstPreviewUrl,
  //       // Copy text input from first row
  //       textInput: firstTextInput,
  //       // Keep other model info as usual
  //       modelName: model.Modl_Name || selectedFiles[i]?.modelName,
  //       itemCode: model.Item_Code || selectedFiles[i]?.itemCode,
  //     };
  //   });

  //   setSelectedFiles(newSelectedFiles);

  //   setTimeout(() => {
  //     setIsClicked(false);
  //   }, 500);
  // };



  const copyToAll = () => {
    setIsClicked(true);

    // Find the first selected row that has data to copy
    const firstRowWithData = Object.values(selectedFiles).find(
      row => row?.file || row?.previewUrl || row?.textInput
    );

    if (!firstRowWithData) {
      showSideAlert("No data found to copy", "error");
      setIsClicked(false);
      return;
    }

    // Extract data from the first row with data
    const firstFile = firstRowWithData.file;
    const firstPreviewUrl = firstRowWithData.previewUrl || "";
    const firstTextInput = firstRowWithData.textInput || "";

    const newSelectedFiles = { ...selectedFiles };

    // Only update the currently selected checkboxes
    Object.keys(newSelectedFiles).forEach(index => {
      if (newSelectedFiles[index]) { // Only if checkbox is selected
        newSelectedFiles[index] = {
          ...newSelectedFiles[index],
          file: firstFile,
          previewUrl: firstPreviewUrl,
          textInput: firstTextInput,
          modelName: ModlMaster[index]?.Modl_Name || newSelectedFiles[index]?.modelName,
          itemCode: ModlMaster[index]?.Modl_Code || newSelectedFiles[index]?.Modl_Code,
        };
      }
    });

    setSelectedFiles(newSelectedFiles);

    setTimeout(() => {
      setIsClicked(false);
    }, 500);
  };


  const RemoveFilter = () => {
    setIsClicked(true); // Start loading

    if (Object.keys(selectedFiles).length === 0) {
      showSideAlert("Already empty", "info");
      setIsClicked(false);
      return;
    }

    setSelectedFiles({});
    showSideAlert("All selected files have been removed", "success");

    setTimeout(() => {
      window.location.reload();
      setIsClicked(false); // Stop loading
    }, 300);
  };

  const { handleExcelDownload, isLoading } = useExcelDownload();

  const handleclick = async () => {
    setIsClicked(true);
    const keys = Object.keys(selectedFiles);

    const hasValidInput = keys.some(
      (key) => selectedFiles[key]?.file || selectedFiles[key]?.textInput
    );

    if (!hasValidInput) {
      Swal.fire({
        icon: "warning",
        title: "Please select at least one file or enter text to upload.",
      });
      setIsClicked(false);
      return;
    }

    let hasError = false;

    for (let i = 0; i < keys.length; i++) {
      const index = keys[i];
      const selected = selectedFiles[index];

      if (!selected || (!selected.file && !selected.textInput)) {
        console.log(`Skipping index ${index} due to no file or text input.`);
        continue;
      }

      try {
        await handleUploadClick(index, true); // Batch upload
      } catch (error) {
        hasError = true;
        console.error(`Upload failed for index ${index}`, error);
      }
    }

    if (!hasError) {
      Swal.fire({
        icon: "success",
        title: "All documents uploaded successfully",
      }).then(() => {
        window.location.reload(); // ✅ Refresh only after successful uploads
      });
    } else {
      Swal.fire({
        icon: "error",
        title: "Some documents failed to upload. Please try again.",
      });
    }

    setIsClicked(false);
  };


  const handleFileChange2 = (event, modelName, index) => {
    const file = event.target.files[0];
    const itemCode = ModlMaster[index]?.Modl_Code;
    if (!file) return;

    // Create a local preview URL for the file
    const previewUrl = URL.createObjectURL(file);

    setSelectedFiles((prev) => ({
      ...prev,
      [index]: { file, modelName, previewUrl, itemCode },
    }));
  };

  const handleUploadClick = async (index, isBatchUpload = false) => {
    const selected = selectedFiles[index];
    if (!selected || (!selected.file && !selected.textInput)) {
      if (!isBatchUpload) {
        Swal.fire({
          icon: "warning",
          title: "Please select a file or enter text first",
        });
      }
      return;
    }

    try {
      const selectedLabel = getSelectedLabel();
      if (selectedLabel === "UPLOAD DOCUMENT") {
        if (!isBatchUpload) {
          Swal.fire({
            icon: "warning",
            title: "Please select Document Type before uploading.",
          });
        }
        return;
      }
      console.log(selected, 'selected')
      const formdata1 = new FormData();
      formdata1.append("EMPCODE", user?.EMPCODE);
      formdata1.append("DocumentType", selectedLabel);
      formdata1.append("ModelName", selected.modelName);
      formdata1.append("ItemCode", selected.itemCode);
      formdata1.append("index", index);

      if (selected.file) {
        formdata1.append("Image", selected.file);
      } else if (selected.textInput) {
        formdata1.append("TextInput", selected.textInput);
      }

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/uploadeddocumentforwhatsapp`,
        formdata1,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      const uploadedImagePath = result.data;

      setSelectedFiles((prev) => ({
        ...prev,
        [index]: {
          ...prev[index],
          uploadedPath: uploadedImagePath,
        },
      }));

      // Show Swal only if NOT batch upload
      if (!isBatchUpload) {
        Swal.fire({
          icon: "success",
          title: `${selectedLabel} for ${selected.modelName} Uploaded Successfully`,
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: error.response?.data.Message || "Failed to upload document",
      });
      console.error("Upload error:", error);
    }
  };

  const getSelectedLabel = () => {
    const selectedOption = WhatsappDocMaster.find(
      (opt) => opt.value === other.WhatsDocMaster
    );
    return selectedOption ? selectedOption.label : "UPLOAD DOCUMENT";
  };
  useEffect(() => {
    findMaster();
  }, [other.WhatsDocMaster]);

  const openPreviewInNewTab = (index) => {
    const selected = selectedFiles[index];

    if (!selected || !selected.previewUrl) {
      // No file selected yet — show message with model name if available
      showSideAlert("Please select a file", "info");
      return;
    }

    // File exists, open preview
    window.open(selected.previewUrl, "_blank");
  };

  const [selectedDocType, setSelectedDocType] = useState(null);
  const [filteredModels, setFilteredModels] = useState([]);

  useEffect(() => {
    const selectedDoc = WhatsappDocMaster.find(
      (opt) => opt.value === other.WhatsDocMaster
    );

    console.log(ModlMaster, "ModlMaster");
    if (selectedDoc) {
      const docType = selectedDoc.label;
      setSelectedDocType(docType);
      setFilteredModels(ModlMaster); // ← Only the documents with selected DOC_TYPE
      setSelectedMiscAdd1(selectedDoc?.Misc_add1 || null);
    }
  }, [other.WhatsDocMaster, WhatsappDocMaster, ModlMaster]);

  const modelOptions = [
    { label: "All", value: "" },
    ...Array.from(new Set(ModlMaster.map((item) => item.Modl_Name))).map(
      (name) => ({
        label: name,
        value: name,
      })
    ),
  ];
  return (
    //correct
    <div className="p-1">
      <div className="mb-2 grid grid-cols-12 gap-2 w-full  ">
        <div className="col-span-12  xl:col-span-2  md:gap-2 flex z-50">
          <Eselect
            mb={8}
            initialValue={other.WhatsDocMaster?.toString()}
            option={WhatsappDocMaster}
            title={"Document Type"}
            name={"WhatsDocMaster"}
            handleInputChange={handleInputChange1}
            h={9}
          />
        </div>
      </div>
      <div className="mb-2 mt-2 grid grid-cols-12 gap-2 w-full sticky top-0 bg-white dark:bg-input rounded-lg shadow-md h-fit z-20">
        <div className="col-span-12 md:col-span-12 flex flex-col md:flex-row md:justify-end gap-2 px-2 py-2">

          <div className="flex items-center mr-auto shadow-md p-1 ">
            <input
              type="checkbox"
              id="selectAll"
              onChange={(e) => {
                const isChecked = e.target.checked;
                const newSelectedFiles = {};
                if (isChecked) {
                  ModlMaster.forEach((model, index) => {
                    newSelectedFiles[index] = selectedFiles[index] || {
                      modelName: model.Modl_Name,
                      itemCode: model.Modl_Code
                    };
                  });
                }
                setSelectedFiles(isChecked ? newSelectedFiles : {});
              }}
              className="mr-2 h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 hover:cursor-pointer"
            />
            <label htmlFor="selectAll" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:cursor-pointer ">
              Select All
            </label>
          </div>




          <Button
            variant={"update"}
            className="w-full md:w-auto"
            onClick={copyToAll}
            size={"sm"}
          >
            Copy Path
          </Button>
          <Button
            variant={"print"}
            className="w-full md:w-auto"
            onClick={RemoveFilter}
            size={"sm"}
          >
            Remove Path
          </Button>
          <Button
            variant={"save"}
            className="w-full md:w-auto"
            onClick={handleclick}
            size={"sm"}
          >
            Upload All
          </Button>
        </div>
      </div>

      {/* <div className="space-y-2">
        
        <div className="grid grid-cols-12 font-semibold text-gray-700 text-sm sticky top-0 bg-white dark:bg-input rounded-lg shadow-md h-fit z-20 p-2">
          <div className="col-span-5 flex items-center gap-2">
            <span>MODEL NAME </span>

             
            <div className="w-80 text-sm">
              <Select
                options={modelOptions}
                value={modelOptions.find(
                  (opt) => opt.value === selectedModelFilter
                )}
                onChange={(selectedOption) =>
                  setSelectedModelFilter(selectedOption?.value || "")
                }
                isClearable
                placeholder="Search Model..."
                className="text-sm"
                styles={{
                  control: (base) => ({
                    ...base,
                    minHeight: "2rem",
                    fontSize: "0.875rem",
                    borderColor: "#d1d5db", 
                  }),
                  menu: (base) => ({
                    ...base,
                    zIndex: 50, 
                  }),
                }}
              />
            </div>
          </div>
          <div className="col-span-3">{getSelectedLabel()}</div>
        </div>

        <div className="space-y-4">
          {filteredModelsList?.map((item, index) => {
            const fileData = selectedFiles[index];
            const showTextInput = selectedMiscAdd1 == "2";
            const showFileInput = selectedMiscAdd1 == "1";
            // console.log(selectedMiscAdd1,'selectedMiscAdd1')
            // console.log(selectedMiscAdd1,'selectedMiscAdd1')
            // console.log(showTextInput,'showTextInput')
            // console.log(showFileInput,'showFileInput')
            return (
              <div key={index} className="grid grid-cols-12 gap-2">
              
                <input
                  type="text"
                  name={`Modl_Name_${index}`}
                  value={item?.Modl_Name || ""}
                  className="col-span-5 h-9 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                  disabled
                />

                {showTextInput ? (
                  <input
                    type="text"
                    name={`uploadDoc_${index}`}
                    value={selectedFiles[index]?.textInput || ""}
                    onChange={(e) => {
                      const textValue = e.target.value;
                      setSelectedFiles((prev) => ({
                        ...prev,
                        [index]: {
                          ...prev[index],
                          textInput: textValue,
                          modelName: item?.Modl_Name,
                          itemCode: item?.Item_Code,
                        },
                      }));
                    }}
                    className="col-span-3 h-9 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                  />
                ) : showFileInput ? (
                  <>
                    <input
                      type="file"
                      name={`uploadDoc_${index}`}
                      onChange={(e) =>
                        handleFileChange2(e, item?.Modl_Name, index)
                      }
                      className="col-span-3 h-9 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                    />
                    <Button
                      variant="update"
                      className="text-sm "
                      onClick={() => openPreviewInNewTab(index)}
                      disabled={!selectedFiles[index]?.previewUrl}
                    >
                      PREVIEW
                    </Button>
                  </>
                ) : null}

                {previewOpen && (
                  <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
                    onClick={() => setPreviewOpen(false)}
                  >
                    <div
                      className="bg-white rounded-md p-4 max-w-4xl w-full max-h-[90vh] overflow-auto"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <h3 className="text-lg font-semibold mb-2">
                        Preview Document for: {previewModelName}
                      </h3>
                      <FileViewer fileLink={previewUrl} />
                      <Button
                        variant="destructive"
                        className="mt-4"
                        onClick={() => setPreviewOpen(false)}
                      >
                        Close
                      </Button>
                    </div>
                  </div>
                )}

                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Button
                    variant={"outline"}
                    onClick={() => handleUploadClick(index)}
                    className="mx-auto text-xs w-full"
                  >
                    Upload Document
                  </Button>
                </div>
                <div className="col-span-1 mt-1">
                  {fileData?.uploadedPath ? (
                    <FileViewer
                      fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${fileData.uploadedPath}`}
                    />
                  ) : (
                    (() => {
                      const matchedDoc = filteredModels.find(
                        (doc) => doc.Item_Code === item.Item_Code
                      );

                      if (!matchedDoc?.IMAGEPATH) return null;

                      const isExternalLink =
                        matchedDoc.IMAGEPATH.startsWith("http");
                      const isVideo = matchedDoc.DOC_TYPE === "VIDEO";

                      if (isVideo && isExternalLink) {
                        return (
                          <a
                            href={matchedDoc.IMAGEPATH}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary"
                          >
                            Click to Watch
                          </a>
                        );
                      }

                      const finalLink = isExternalLink
                        ? matchedDoc.IMAGEPATH
                        : `https://erp.autovyn.com/backend/fetch?filePath=${matchedDoc.IMAGEPATH}`;

                      return <FileViewer fileLink={finalLink} />;
                    })()
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div> */}



      <div className="space-y-2 overflow-y-scroll h-[650px]">
        {/* Filter Header */}
        <div className="grid grid-cols-12 gap-2 items-center font-semibold text-gray-700 text-sm sticky top-0 bg-white dark:bg-input rounded-lg shadow-md h-fit z-20 p-2">
          <div className="col-span-12 sm:col-span-7 lg:col-span-5 flex flex-col sm:flex-row items-start sm:items-center gap-2">
            <span>MODEL NAME</span>
            <div className="w-full sm:w-80 text-sm">
              <Select
                options={modelOptions}
                value={modelOptions.find((opt) => opt.value === selectedModelFilter)}
                onChange={(selectedOption) => setSelectedModelFilter(selectedOption?.value || "")}
                isClearable
                placeholder="Search Model..."
                className="text-sm"
                styles={{
                  control: (base) => ({
                    ...base,
                    minHeight: "2rem",
                    fontSize: "0.875rem",
                    borderColor: "#d1d5db",
                  }),
                  menu: (base) => ({
                    ...base,
                    zIndex: 50,
                  }),
                }}
              />
            </div>
          </div>
          <div className="col-span-12 sm:col-span-5 lg:col-span-3">{getSelectedLabel()}</div>
        </div>

        {/* List of Items */}
        <div className="space-y-4">
          {filteredModelsList?.map((item, index) => {
            const fileData = selectedFiles[index];
            const showTextInput = selectedMiscAdd1 == "2";
            const showFileInput = selectedMiscAdd1 == "1";

            return (
              <div key={index} className="grid grid-cols-12 gap-2">

                {/* Checkbox */}
                <div className=" col-span-12 sm:col-span-7 lg:col-span-5 h-9 rounded-md dark:bg-input bg-white flex ">
                  <div className="p-1 mt-1">
                    <input
                      type="checkbox"
                      checked={!!selectedFiles[index]}
                      onChange={(e) => {
                        const isChecked = e.target.checked;
                        setSelectedFiles(prev => ({
                          ...prev,
                          [index]: isChecked
                            ? (prev[index] || {
                              modelName: item?.Modl_Name,
                              itemCode: item?.Modl_Code
                            })
                            : undefined
                        }));
                      }}
                      className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 bg-white"
                    />
                  </div>

                  <div className="mt-1">
                    <input
                      type="text"
                      name={`Modl_Name_${index}`}
                      value={item?.Modl_Name || ""}
                      disabled
                      className="px-3 py-1 text-sm shadow-sm placeholder:text-slate-500 focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                    />
                  </div>
                </div>

                {/* Conditional Input Field */}
                {showTextInput ? (
                  <input
                    type="text"
                    name={`uploadDoc_${index}`}
                    value={selectedFiles[index]?.textInput || ""}
                    onChange={(e) => {
                      const textValue = e.target.value;
                      setSelectedFiles((prev) => ({
                        ...prev,
                        [index]: {
                          ...prev[index],
                          textInput: textValue,
                          modelName: item?.Modl_Name,
                          itemCode: item?.Modl_Code,
                        },
                      }));
                    }}
                    className="col-span-12 sm:col-span-5 lg:col-span-3 h-9 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm placeholder:text-slate-500 focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                  />
                ) : showFileInput ? (
                  <>
                    <input
                      type="file"
                      name={`uploadDoc_${index}`}
                      onChange={(e) => handleFileChange2(e, item?.Modl_Name, index)}
                      className="col-span-12 sm:col-span-5 lg:col-span-3 h-9 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm placeholder:text-slate-500 focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                    />
                    <Button
                      variant="update"
                      className="col-span-12 sm:col-span-2 lg:col-span-1 text-sm w-full"
                      onClick={() => openPreviewInNewTab(index)}
                      disabled={!selectedFiles[index]?.previewUrl}
                    >
                      PREVIEW
                    </Button>
                  </>
                ) : null}

                {/* Upload Button */}
                <div className="col-span-12 sm:col-span-4 lg:col-span-2">
                  <Button
                    variant={"outline"}
                    onClick={() => handleUploadClick(index)}
                    className="text-xs w-full"
                  >
                    Upload Document
                  </Button>
                </div>

                {/* File Viewer */}
                <div className="col-span-12 sm:col-span-2 lg:col-span-1 mt-1">
                  {fileData?.uploadedPath ? (
                    <FileViewer fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${fileData.uploadedPath}`} />
                  ) : (() => {
                    const matchedDoc = filteredModels.find((doc) => doc.Modl_Code === item.Modl_Code);
                    if (!matchedDoc?.IMAGEPATH) return null;

                    const isExternalLink = matchedDoc.IMAGEPATH.startsWith("http");
                    const isVideo = matchedDoc.DOC_TYPE === "VIDEO";
                    const finalLink = isExternalLink
                      ? matchedDoc.IMAGEPATH
                      : `https://erp.autovyn.com/backend/fetch?filePath=${matchedDoc.IMAGEPATH}`;

                    return isVideo && isExternalLink ? (
                      <a href={matchedDoc.IMAGEPATH} target="_blank" rel="noopener noreferrer" className="text-primary">
                        Click to Watch
                      </a>
                    ) : (
                      <FileViewer fileLink={finalLink} />
                    );
                  })()}
                </div>
              </div>
            );
          })}
        </div>

        {/* Preview Modal */}
        {previewOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
            onClick={() => setPreviewOpen(false)}
          >
            <div
              className="bg-white rounded-md p-4 max-w-4xl w-full max-h-[90vh] overflow-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-lg font-semibold mb-2">Preview Document for: {previewModelName}</h3>
              <FileViewer fileLink={previewUrl} />
              <Button variant="destructive" className="mt-4" onClick={() => setPreviewOpen(false)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </div>








      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
}

export default ModelForm;
