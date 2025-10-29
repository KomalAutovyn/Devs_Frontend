"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import SelectSearch from "@/components/atoms/Select";
import { useRouter } from "next/navigation";
import DataTable from "../Reports/_reportsection";
import { Checkbox } from "antd";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import SmallTitle from "@/components/atoms/smallTitle";
import Ainput from "@/components/atoms/Input";
import { LiaEdit } from "react-icons/lia";
import { AiOutlineAudit } from "react-icons/ai";

const columns1 = [
  {
    Header: "Id",
    accessor: "UTD",
    width: 10,
  },
  {
    Header: "SubCategory",
    accessor: "name",
    width: 10,
  },
  {
    Header: "Category",
    accessor: "Category",
    width: 10,
  },
  {
    Header: "Series Wise",
    accessor: "Series",
    width: 10,
    align: "center",
    Cell: ({ value }) => {
      if (value) {
        return (
          <FaCheckCircle
            title={"vehicle invoice"}
            style={{
              fontSize: "30px",
              fontWeight: "bold",
              color: "green", // Customize the color for a nice look
            }}
            className="text-center"
          />
        );
      } else {
        return (
          <FaTimesCircle
            className="text-center"
            style={{
              color: "red", // You can change this to another color for a more appealing contrast
              fontSize: "30px",
            }}
            title="No Image"
          />
        );
      }
    },
  },
  {
    Header: "AMC",
    accessor: "AMC",
    width: 10,
    Cell: ({ value }) => {
      if (value) {
        return (
          <FaCheckCircle
            title={"vehicle invoice"}
            style={{
              fontSize: "30px",
              fontWeight: "bold",
              color: "green", // Customize the color for a nice look
            }}
            className="text-center"
          />
        );
      } else {
        return (
          <FaTimesCircle
            className="text-center"
            style={{
              color: "red", // You can change this to another color for a more appealing contrast
              fontSize: "30px",
            }}
            title="No Image"
          />
        );
      }
    },
  },
  {
    Header: "Depreciation Method",
    accessor: "Depreciation_Method",
    width: 10,
    Cell: ({ value }) => {
      if (value) {
        return value;
      } else {
        return (
          <FaTimesCircle
            className="text-center"
            style={{
              color: "red", // You can change this to another color for a more appealing contrast
              fontSize: "30px",
            }}
            title="No Image"
          />
        );
      }
    },
  },
  {
    Header: "Common Asset",
    accessor: "common",
    width: 10,
    Cell: ({ value }) => {
      if (value) {
        return (
          <FaCheckCircle
            title={"vehicle invoice"}
            style={{
              fontSize: "30px",
              fontWeight: "bold",
              color: "green", // Customize the color for a nice look
            }}
            className="text-center"
          />
        );
      } else {
        return (
          <FaTimesCircle
            className="text-center"
            style={{
              color: "red", // You can change this to another color for a more appealing contrast
              fontSize: "30px",
            }}
            title="No Image"
          />
        );
      }
    },
  },
  {
    Header: "Characteristic",
    accessor: "Characteristic",
    width: 10,
    Cell: ({ value }) => {
      if (value) {
        return (
          <FaCheckCircle
            title={"vehicle invoice"}
            style={{
              fontSize: "30px",
              fontWeight: "bold",
              color: "green", // Customize the color for a nice look
            }}
            className="text-center"
          />
        );
      } else {
        return (
          <FaTimesCircle
            className="text-center"
            style={{
              color: "red", // You can change this to another color for a more appealing contrast
              fontSize: "30px",
            }}
            title="No Image"
          />
        );
      }
    },
  },
];
const option = [
  { value: "Written Down Value (WDV)", label: "Written Down Value (WDV)" },
  { value: "Straight Line", label: "Straight Line" },
  { value: "Double Declining Balance", label: "Double Declining Balance" },
  { value: "Units of Production", label: "Units of Production" },
  { value: "Sum of the Years' Digits", label: "Sum of the Years' Digits" },
];
const Discountreport = () => {
  const user = useCurrentUser();
  const router = useRouter();
  const [isClicked, setIsClicked] = useState(false);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [check, setCheck] = useState(true);
  const [IsDialogOpen3, setIsDialogOpen3] = useState(false);
  const [IsDialogOpen5, setIsDialogOpen5] = useState(false);
  const [groupedCharacteristics, setGroupedCharacteristics] = useState({});
  const [subId, setsubId] = useState();
  const [clickedFixedIcon, setClickedFixedIcon] = useState(null);
  const [editType, setEditType] = useState(null);

  function getCurrentDate(monthsBack = 0) {
    const today = new Date();
    today.setMonth(today.getMonth() - monthsBack);
    const year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = today.getDate();
    if (month < 10) {
      month = "0" + month;
    }
    if (day < 10) {
      day = "0" + day;
    }
    return `${year}-${month}-${day}`;
  }

  const [formdata1, setformdata1] = useState({
    name: "",
    Created_by: user?.name,
    Group_Id: "",
    icon: null,
    Series: null,
    AMC: null,
    Depreciation_Method: null,
  });
  const [formdata2, setformdata2] = useState({
    Name: [""],
    Type: "",
    Category: null,
    SubCategory: null,
    AssetProduct: null,
    TypeValue: null,
    Created_by: user?.name,
  });
  const [isEditing, setIsEditing] = useState(false); // To toggle between Save/Update

  const handleInputChange2 = (name, value) => {
    if (name === "Type") {
      // Limit the "Type" input to a maximum of 10 characters
      const trimmedTypeValue = value.slice(0, 10);
      setformdata2({ ...formdata2, Type: trimmedTypeValue });
    } else if (name === "Name") {
      // Split input by commas, limit each name to 6 characters, and trim spaces
      const nameArray = value.split(",").map((item) => item.trim().slice(0, 6));

      // Update the state with the nameArray
      setformdata2({ ...formdata2, Name: nameArray });
    }
  };

  const handleInputChange1 = (name, value) => {
    console.log(name, value, "s;s");
    setformdata1((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const handlecheckbox = (e) => {
    handleInputChange1(e.target.name, e.target.checked);
  };
  useEffect(() => {
    if (subId) {
      fetchData();
    }
  }, [subId]);
  const Addcharacterisrtic = async () => {
    setformdata2({
      Name: [""],
      Type: "",
      TypeValue: null,
      Category: null,
      SubCategory: null,
      AssetProduct: null,
      Created_by: user?.name,
    });
    setIsEditing(false);
    setIsDialogOpen5(true);
    console.log(subId, "komal");
    console.log(clickedFixedIcon, "nuwal");
  };
  const Addcharacter = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/asset/AddCharacter`,
        {
          Type: formdata2.Type,
          Name: formdata2.Name,
          Category: clickedFixedIcon,
          SubCategory: subId,
          Created_by: user?.name,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      // Show success message

      // Reset formdata2
      setformdata2({
        Name: [""],
        Type: "",
        Category: null,
        SubCategory: null,
        AssetProduct: null,
        Created_by: user?.name,
      });

      // Fetch updated data
      await fetchData();
    } catch (error) {
      console.error("Error adding characteristic:", error);
    }
  };
  const groupByType = (data) => {
    console.log(data, "komalnuwal");
    return data.reduce((acc, curr) => {
      // If the type doesn't exist in the accumulator, initialize it
      if (!acc[curr.type]) {
        acc[curr.type] = {
          TypeValue: curr.TypeValue, // Store TypeValue for each type
          names: [],
        };
      }
      // Push the name into the names array for that type
      acc[curr.type].names.push(curr.name);
      return acc;
    }, {});
  };
  const fetchData = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/asset/ShowCharacteristic`,
        {
          SubCategory: subId,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      // Group the data and update state
      console.log(response.data, "response.data");
      const groupedData = groupByType(response.data);
      console.log(groupedData, "groupedData by her");
      setGroupedCharacteristics(groupedData);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const todayOneMonthBackDate = getCurrentDate(1);
  const [branch, setBranch] = useState([]);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
    Asset_Category: "",
    Subcategory: "",
    Asset_Type: "",
    branch: user?.branch,
    Image: null,
  });
  const [tabledata, setTabledata] = useState([]);
  useEffect(() => {
    data();
    api();
  }, []);
  const [Assetcategory, setAssetcategory] = useState([]);
  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const api = async () => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
        {
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      console.log(result.data, "sgsyc");
      setBranch(result.data.branch);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
    }
    //show branch
  };

  useEffect(() => {
    AddCategory();
  }, []);
  const AddCategory = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/PurchaseEntryAsset`,
        {},
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );
      setAssetcategory(result.data);
    } catch (error) {
      console.error("Error fetching sequence number:", error);
    }
  };

  const data = async () => {
    setIsClicked(true);
    setsellectedrowdata([]);
    setCheck(true);
    //show button data
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/AllSubCategoryView`,
        {
          loc_code: user?.branch,
          Category: dates.Asset_Category,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      setTabledata(result.data.Result);
      setIsClicked(false);
      setsellectedrowdata([]);
      setCheck(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
      setCheck(false);
    }
  };
  const remove = () => {
    setDates((prevData) => ({
      ...prevData,
      Subcategory: null,
      Asset_Category: null,
    }));
  };

  const Doubleclick = async (row) => {
    setformdata1(row);
    setIsDialogOpen3(true);
    setsubId(row.UTD);
    setClickedFixedIcon(row.Category);
  };
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setDates((prevData) => ({
      ...prevData,
      Image: file,
    }));
  };
  const handleEdit = (type, names, TypeValue) => {
    setformdata2({
      ...formdata2,
      Type: type,
      Name: names,
      TypeValue: TypeValue,
    });
    setIsEditing(true); // Enable editing mode
    setEditType(type); // Track the type being edited
  };

  const Updatesubcategory = async () => {
    try {
      if (dates.Image) {
        const fileExtension = dates.Image.name.split(".").pop().toLowerCase();
        const allowedExtensions = [
          "jpg",
          "jpeg",
          "png",
          "gif",
          "jfif",
          "tiff",
          "tif",
          "bmp",
          "webp",
          "avif",
        ];
        const formdata2 = new FormData();
        formdata2.append("name", user?.name);
        formdata2.append("Image", dates.Image);
        // Upload the image
        const imageResult = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Asset/uploadedImage`,
          formdata2,
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        // Set the uploaded image URL in the formdata1
        formdata1.icon = imageResult.data;
      }

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/asset/Updatesubcategory`,
        {
          name: formdata1.name,
          id: formdata1.UTD,
          icon: formdata1.icon,
          Series: formdata1.Series,
          AMC: formdata1.AMC,
          Depreciation_Method: formdata1.Depreciation_Method,
          common: formdata1.common,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setDates((prevDates) => ({
        ...prevDates,
        Image: null,
      }));
      setIsDialogOpen3(false);
      await data();
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const Updatecharacter = async () => {
    console.log(formdata2, "formdata2");

    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/asset/UpdateCharacter`, // Assuming you're using a PUT request for update
        {
          Type: formdata2.Type,
          Name: formdata2.Name,
          TypeValue: formdata2.TypeValue,
          Category: clickedFixedIcon,
          SubCategory: subId,
          Created_by: user?.name,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      // Reset form after update
      setformdata2({
        Name: [""],
        Type: "",
        TypeValue: null,
        Category: null,
        SubCategory: null,
        AssetProduct: null,
        Created_by: user?.name,
      });

      setIsEditing(false); // Exit editing mode
      setEditType(null); // Clear edit type

      await fetchData(); // Refresh data after update
    } catch (error) {
      console.error("Error updating characteristic:", error);
    }
  };

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-1">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                <AiOutlineAudit
                  size={22}
                  className="text-gray-700 dark:text-gray-300"
                />
                SubCategory VIEW
              </div>
              <div className="flex gap-x-5">
                <Button variant={"print"} onClick={() => window.history.back()}>
                  Back
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="md:col-span-12 gap-2 mt-2">
          <div className="px-6 py-1">
            <div className="grid grid-cols-12 justify-end">
              <div className="col-span-12 lg:col-span-6 flex gap-x-2">
                <SelectSearch
                  title={"filter by  Category"}
                  options={Assetcategory}
                  name="Asset_Category"
                  selectedValue={dates.Asset_Category}
                  handleInputChange={handleDateChange}
                />
                <Button variant={"outline"} className="mt-6" onClick={data}>
                  Show
                </Button>
                <Button variant={"print"} className="mt-6" onClick={remove}>
                  Remove Filter
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-1  pb-4 rounded-lg p-2">
          <div className="md:col-span-12">
            <DataTable
              columns={columns1}
              data={tabledata}
              onRowDoubleClick={Doubleclick}
            />
          </div>
        </div>
      </div>
      <div className="col-span-12 mt-2 items-center">
        <Dialog open={IsDialogOpen3} onOpenChange={setIsDialogOpen3}>
          <DialogContent className="w-[500px] max-w-screen-md xs:h-[500px] bg-off dark:bg-dark">
            <DialogHeader>
              <DialogTitle className="text-center">
                <SmallTitle text="UPDATE SUB CATEGORY" />
              </DialogTitle>
              <DialogDescription>
                <div className="lg:col-span-4 p-2 mb-4 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12 xs:col-span-12">
                  <div className="grid grid-cols-12 gap-2">
                    <div className="lg:col-span-12 md:col-span-12 col-span-12">
                      <Ainput
                        type="text"
                        title="SUBCATEGORY NAME"
                        name="name"
                        value={formdata1.name}
                        handleInputChange={handleInputChange1}
                      />
                    </div>
                    <div className=" lg:col-span-12 md:col-span-12 col-span-12 flex gap-x-4 px-4">
                      <Checkbox
                        checked={formdata1.Series}
                        onChange={handlecheckbox}
                        title="Maintain"
                        name="Series"
                      />
                      <label className="flex   capitalize text-xs font-bold">
                        Maintain Serial Wise Assets
                      </label>
                    </div>
                    <div className=" lg:col-span-12 md:col-span-12 col-span-12 flex gap-x-4 px-4">
                      <Checkbox
                        checked={formdata1.AMC}
                        onChange={handlecheckbox}
                        title="AMC"
                        name="AMC"
                      />
                      <label className="flex capitalize text-xs font-bold">
                        Annual Maintenance Contract(AMC)
                      </label>
                    </div>
                    <div className=" lg:col-span-12 md:col-span-12 col-span-12 flex gap-x-4 px-4">
                      <Checkbox
                        checked={formdata1.common}
                        onChange={handlecheckbox}
                        title="Common Asset"
                        name="common"
                      />
                      <label className="flex capitalize text-xs font-bold">
                        Common Asset
                      </label>
                    </div>
                    <div className="lg:col-span-12 md:col-span-12 col-span-12">
                      <SelectSearch
                        title={"Depreciation Method"}
                        options={option}
                        name="Depreciation_Method"
                        selectedValue={formdata1.Depreciation_Method}
                        handleInputChange={handleInputChange1}
                      />
                    </div>
                    <div className="lg:col-span-12 md:col-span-12 col-span-12 w-full flex justify-center">
                      <Button
                        variant={"outline"}
                        onClick={Addcharacterisrtic}
                        className="w-full"
                      >
                        ADD characteristics
                      </Button>
                    </div>
                    <div className="lg:col-span-12 md:col-span-12 col-span-12 flex items-center">
                      <div className="lg:col-span-6 md:col-span-6 col-span-6">
                        <label className="capitalize text-xs font-bold mb-1">
                          CHANGE ICON
                        </label>
                        <input
                          id="imageInput"
                          type="file"
                          title="upload Document"
                          name="uploadDoc"
                          onChange={(event) => handleFileChange(event)}
                          className="h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="lg:col-span-12 md:col-span-12 col-span-12 w-full flex justify-center mt-4">
                    <Button variant={"update"} onClick={Updatesubcategory}>
                      UPDATE
                    </Button>
                  </div>
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
      <div className="col-span-12 mt-2 items-center">
        <Dialog open={IsDialogOpen5} onOpenChange={setIsDialogOpen5}>
          <DialogContent className="w-[500px] max-w-screen-md xs:h-[600px] bg-off dark:bg-dark">
            <DialogHeader>
              <DialogTitle className="text-center">
                <SmallTitle text="ADD CHARCTERISTICS" />
              </DialogTitle>
              <DialogDescription>
                <div className="lg:col-span-4 p-2 mb-4 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12 xs:col-span-12">
                  <div className="grid grid-cols-12 gap-2">
                    <div className="lg:col-span-12 md:col-span-12 col-span-12 xs:col-span-12">
                      <Ainput
                        type="text"
                        title="CHARACTERISTIC TYPE"
                        name="Type"
                        value={formdata2.Type}
                        handleInputChange={handleInputChange2}
                      />
                    </div>

                    <div className="lg:col-span-12 md:col-span-12 col-span-12 xs:col-span-12">
                      <Ainput
                        type="text"
                        title="CHARACTERISTIC NAMES (comma-separated)"
                        name="Name"
                        value={formdata2.Name.join(", ")} // Join the array as a comma-separated string
                        handleInputChange={handleInputChange2}
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-12 md:col-span-12 col-span-12 w-full flex justify-center mt-4">
                    {/* Show Update button if editing, else show Save button */}
                    {isEditing ? (
                      <Button variant={"update"} onClick={Updatecharacter}>
                        UPDATE
                      </Button>
                    ) : (
                      <Button variant={"save"} onClick={Addcharacter}>
                        SAVE
                      </Button>
                    )}
                  </div>

                  <div className="lg:col-span-12 md:col-span-12 col-span-12 mt-6">
                    {Object.entries(groupedCharacteristics).map(
                      (
                        [type, { TypeValue, names }] // Destructure TypeValue from the grouped data
                      ) => (
                        <div key={type} className="mb-4">
                          {/* Type with Edit button */}
                          <div className="flex items-center justify-start mb-2">
                            <div className="font-bold text-sm">{type}</div>
                            <span
                              className="text-red-500 ml-2 text-xl font-semibold cursor-pointer"
                              onClick={() => handleEdit(type, names, TypeValue)} // Pass TypeValue to handleEdit
                            >
                              <LiaEdit />
                            </span>
                          </div>

                          {/* Display Names */}
                          <div className="flex flex-wrap gap-2">
                            {names.map((name, idx) => (
                              <div
                                key={idx}
                                className="relative flex items-center bg-gray-100 rounded-lg"
                              >
                                <input
                                  type="text"
                                  value={name.toUpperCase()}
                                  readOnly
                                  onChange={(e) =>
                                    handleNameChange(type, idx, e.target.value)
                                  }
                                  className="text-sm py-1 pl-2 pr-10 w-28 h-7 bg-transparent outline-none rounded-lg"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
};

export default Discountreport;
