"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import MediumTitle from "@/components/atoms/MediumTitle";
import { useEffect, useState } from "react";
import { IoCarSport, IoReturnUpBackOutline } from "react-icons/io5";
import { MdDelete, MdLaptopMac, MdNoteAdd } from "react-icons/md";
import { GiMouse } from "react-icons/gi";
import { MdTableBar } from "react-icons/md";
import { HiMiniPencilSquare } from "react-icons/hi2";
import { RiMarkPenFill } from "react-icons/ri";
import { Checkbox } from "antd";
import { useRouter } from "next/navigation";
import { LiaEdit } from "react-icons/lia";
import {
  FaMotorcycle,
  FaBuilding,
  FaCar,
  FaPlusCircle,
  FaWarehouse,
  FaHospital,
  FaBoxOpen,
  FaFolderOpen,
  FaLightbulb,
} from "react-icons/fa";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PiOfficeChairFill } from "react-icons/pi";
import {
  RiComputerFill,
  RiBattery2ChargeFill,
  RiBox3Fill,
} from "react-icons/ri";
import { IoLibrarySharp } from "react-icons/io5";
import { GiHealthNormal, GiPapers } from "react-icons/gi";
import { GrVmMaintenance } from "react-icons/gr";
import SmallTitle from "@/components/atoms/smallTitle";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { AiOutlineAudit, AiOutlineWoman } from "react-icons/ai";
import Swal from "sweetalert2";
import { useToast } from "@/components/ui/use-toast";
import Image from "next/image";
import { updateLocaleOption } from "primereact/api";
import DataTable from "@/components/Templates/reactTable";
import SelectSearch from "@/components/atoms/Select";
const iconMapping = {
  FaMotorcycle,
  FaBuilding,
  FaCar,
  FaPlusCircle,
  FaWarehouse,
  FaHospital,
  FaBoxOpen,
  FaFolderOpen,
  FaLightbulb,
  IoCarSport,
  MdLaptopMac,
  MdTableBar,
  GiMouse,
  GiHealthNormal,
  GiPapers,
  HiMiniPencilSquare,
  RiMarkPenFill,
  RiComputerFill,
  RiBattery2ChargeFill,
  RiBox3Fill,
  PiOfficeChairFill,
  IoLibrarySharp,
  GrVmMaintenance,
  AiOutlineWoman,
};

const maindata = [
  { Field_Name: "Name", Field_Type: "TEXT", Field_Req: 1, Field_Attr: 1 },
];
function showSideAlert(message, type) {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 5000,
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
export default function Home() {
  const user = useCurrentUser();
  const [btnBlock, setbtnBlock] = useState(true);
  const [selectedAsset, setSelectedAsset] = useState({
    subcategories: [],
  });
  const [Template_Id, setTemplateName] = useState();
  const [Id, setId] = useState();
  const [assetname, setassetname] = useState();
  const [asseticon, setasseticon] = useState();
  const [subasseticon, setsubasseticon] = useState();
  const [subassetname, setsubassetname] = useState();
  const [subasset, setsubasset] = useState();
  const [subId, setsubId] = useState();
  const [GroupId, setGroupId] = useState();
  const [subindex, setsubindex] = useState();
  const [fixedAssets, setfixedAssets] = useState([]);
  const [isEditing, setIsEditing] = useState(false); // To toggle between Save/Update
  const [editType, setEditType] = useState(null);
  const [group, setgroup] = useState(null);
  const [clickedFixedIcon, setClickedFixedIcon] = useState(null);
  const [clickedFixedsubIcon, setClickedFixedsubIcon] = useState(null);
  const [clickedFixedsubname, setClickedFixedsubname] = useState(null);
  const [clickedFixedname, setClickedFixedname] = useState(null);
  const [IsDialogOpen, setIsDialogOpen] = useState(false);
  const [groupedCharacteristics, setGroupedCharacteristics] = useState({});
  const [IsDialogOpen1, setIsDialogOpen1] = useState(false);
  const [IsDialogOpen2, setIsDialogOpen2] = useState(false);
  const [IsDialogOpen3, setIsDialogOpen3] = useState(false);
  const [IsDialogOpen5, setIsDialogOpen5] = useState(false);
  const [columns, setColumns] = useState(maindata);
  const [animationClass, setAnimationClass] = useState("");
  const [isDialogOpen4, setIsDialogOpen4] = useState(false);
  const [isMoreDetailsOpen, setIsMoreDetailsOpen] = useState(false);
  const [IsDialogOpen6, setIsDialogOpen6] = useState(false);
  const [UOMoption, setUOMoption] = useState([]);
  const [purchaseValues, setPurchaseValues] = useState({});

  const [loader, setloader] = useState(false);
  const { toast } = useToast();
  const [dates, setDates] = useState({
    Image: null,
  });

  const [formdata, setformdata] = useState({
    name: "",
    Created_by: user?.name,
    Asset_Type: 1,
    icon: null,
    DPRATE: null,
  });
  const [formdata1, setformdata1] = useState({
    name: "",
    Created_by: user?.name,
    Group_Id: "",
    icon: null,
    Series: null,
    AMC: null,
    Depreciation_Method: null,
    UOM: null,
    HSN: null,
    itemType: null,
  });

  const option = [
    { value: "Written Down Value (WDV)", label: "Written Down Value (WDV)" },
    { value: "Straight Line", label: "Straight Line" },
    { value: "Double Declining Balance", label: "Double Declining Balance" },
    { value: "Units of Production", label: "Units of Production" },
    { value: "Sum of the Years' Digits", label: "Sum of the Years' Digits" },
  ];

  useEffect(() => {
    AssetsView();
    ItemName();
  }, []);
  const validateData = (data) => {
    const fieldNames = new Set();

    for (const item of data) {
      if (!item.Field_Name || item.Field_Name.trim() === "") {
        return "Columnn name can not be Empty";
      }

      if (fieldNames.has(item.Field_Name)) {
        return "Columnn name can not be Same";
      }

      fieldNames.add(item.Field_Name);
    }

    return false;
  };
  const handleEditClick = async (id) => {
    setloader(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/asset/EditTemplate`,
        {
          id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setbtnBlock(false);
      if (result.data.data?.length > 0) {
        setColumns(result.data.data);
      } else {
        setColumns(maindata);
      }
      setTemplateName(id);
      // setTemplates(result.data.data)
    } catch (error) {
      setTimeout(() => {
        setloader(false);
      }, 700);
      console.error("Error fetching data:", error);
    }
  };
  const saveExpenseTemplate = async () => {
    const validation = validateData(columns);
    setloader(true);
    if (validation) {
      showSideAlert(validation, "warning");
      return;
    }
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/asset/saveAssetTemplate`,
        {
          Template_Id,
          columns,
          Created_By: user?.id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      // setTemplates(result.data.data);
      setColumns(maindata);
      setTemplateName("");
      setTimeout(() => {
        setloader(false);
      }, 700);
      showSideAlert("Template saved", "success");
    } catch (error) {
      setTimeout(() => {
        setloader(false);
      }, 700);

      showSideAlert(
        error?.response?.data?.Message || "Error Saving data",
        "warning"
      );
      console.error("Error fetching data:", error);
    }
  };

  const Updatecategory = async () => {
    if (!formdata.name || formdata.name.trim() === "") {
      showSideAlert("Please Enter New Category Name", "info");
      return;
    }

    try {
      // Check if an image is provided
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

        if (!allowedExtensions.includes(fileExtension)) {
          showSideAlert("Only Images are allowed", "info");
          return;
        }

        // Create FormData for image upload
        const formdata2 = new FormData();
        formdata2.append("name", user?.name);
        formdata2.append("Image", dates.Image);

        // Upload the image
        const imageResult = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Asset/uploadedImage`,
          formdata2,
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );

        // Update formdata with the uploaded image URL
        formdata.icon = imageResult.data;
      }

      // Update the category with new data
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/asset/Updatecategory`,
        {
          name: formdata.name,
          id: Id,
          icon: formdata.icon,
          DPRATE: formdata.DPRATE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      //Save Templates
      await saveExpenseTemplate();

      // Show success alert
      showSideAlert("Category Updated Successfully", "success");
      setIsDialogOpen2(false);
      // Optional: Reset formdata if needed
      setformdata({
        name: "",
        icon: null,
        Created_by: user?.name,
        Asset_Type: 1,
      });

      // Refresh the assets view
      await AssetsView();

      // Reset the dates state
      setDates((prevDates) => ({
        ...prevDates,
        Image: null,
      }));
    } catch (error) {
      toast({
        title: `${error.response?.data.Message}`,
        variant: "destructive",
      });
      console.error("Error saving subcategory:", error);
    }
  };

  const Updatesubcategory = async () => {
    if (!formdata1.name || formdata1.name == "" || formdata1.name == " ") {
      showSideAlert("Enter SubCategory Name", "info");
      return;
    }

    if (formdata1.HSN && formdata1.HSN.length > 6) {
      showSideAlert("HSN value cannot exceed 6 digits", "info");
      return;
    }

    console.log(formdata1, "formdata1");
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

        if (!allowedExtensions.includes(fileExtension)) {
          showSideAlert("Only Images are allowed", "info");
          return;
        }

        const formdata2 = new FormData();
        formdata2.append("name", user?.name);
        formdata2.append("Image", dates.Image);
        // Upload the image
        const imageResult = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Asset/uploadedImage`,
          formdata2,
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        // Set the uploaded image URL in the formdata1
        formdata1.icon = imageResult.data;
      }
console.log(selectedAsset,'selectedAsset')
console.log(GroupId,'Updatesubcategory')
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/asset/Updatesubcategory`,
        {
          name: formdata1.name,
          id: subId,
          icon: formdata1.icon,
          Series: formdata1.Series,
          AMC: formdata1.AMC,
          Depreciation_Method: formdata1.Depreciation_Method,
          common: formdata1.common,
          UOM: formdata1.UOM,
          HSN: formdata1.HSN,
          itemType: formdata1.itemType,
          GroupId: GroupId,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      showSideAlert("Category Updated Successfully", "success");
      setformdata1({
        name: "",
        icon: null,
        Created_by: user?.name,
        Group_Id: "",
        Series: null,
        AMC: null,
        Depreciation_Method: null,
        common: null,
      });
      setSelectedAsset((prev) => {
        const updatedSubcategories = [...prev.subcategories];
        updatedSubcategories[subindex] = result.data.Result;
        return {
          ...prev,
          subcategories: updatedSubcategories,
        };
      });
      setDates((prevDates) => ({
        ...prevDates,
        Image: null,
      }));
      setIsDialogOpen3(false);
    } catch (error) {
      toast({
        title: `${error.response?.data.Message}`,
        variant: "destructive",
      });
      console.error("Error saving subcategory:", error);
    }
  };

  const showSubgroup = (asset) => {
    console.log(asset,'asset')
    setSelectedAsset(asset);
    setClickedFixedIcon(asset.id);
    setClickedFixedname(asset.name);
    setgroup([]);
    setGroupId(asset.id)
    setClickedFixedsubIcon(false);
    setClickedFixedsubname(false);
  };

  const showdata = (id) => {
    console.log(id);
  };

  const OnDoubleClick = () => {
    setIsDialogOpen(true);
    setDates((prevDates) => ({
      ...prevDates,
      Image: null,
    }));
  };
  const handleTemplete = async (asset) => {
    console.log(asset, "slslslsl");
    await handleEditClick(asset.id);
    setTemplateName(asset.id);
    setIsDialogOpen2(true);
    setDates((prevDates) => ({
      ...prevDates,
      Image: null,
    }));
    setformdata((prev) => ({
      ...prev,
      name: asset.name,
      icon: asset.icon,
      DPRATE: asset.DPRATE,
    }));
    setId(asset.id);
    setassetname(asset.name);
    setasseticon(asset.icon);
  };

  const handlesubgategory = async (asset, index) => {
    console.log(asset, "fd");
    console.log(clickedFixedsubname, "clickedFixedsubname");
    setIsDialogOpen3(true);
    setDates((prevDates) => ({
      ...prevDates,
      Image: null,
    }));
    setformdata1((prev) => ({
      ...prev,
      name: asset.name,
      icon: asset.icon,
      Series: asset.Series,
      AMC: asset.AMC,
      Depreciation_Method: asset.Depreciation_Method,
      HSN: asset.HSN,
      UOM: asset.UOM,
      itemType: asset.itemType,
    }));
    setsubasset(asset.name);
    setsubId(asset.id);
    // setGroupId(asset.Group_Id);
    setsubindex(index);
    setsubasseticon(asset.icon);
  };
  const OnDoubleClick1 = (asset) => {
    console.log(asset, "asset");

    if (!asset.id) {
      toast({
        title: "First Select Category",
        variant: "destructive",
      });
      return;
    }

    setformdata1((prevData) => ({
      ...prevData,
      Group_Id: asset.id,
      AMC: null,
      Depreciation_Method: null,
      name: null,
      Series: null,
    }));
    setIsMoreDetailsOpen(false);
    setIsDialogOpen1(true);
    setDates((prevDates) => ({
      ...prevDates,
      Image: null,
    }));
    setsubassetname(asset.name);
  };

  const handleInputChange = (name, value) => {
    setformdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleInputChange1 = (name, value) => {
    console.log(name, value, "s;s");
    setformdata1((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setDates((prevData) => ({
      ...prevData,
      Image: file,
    }));
  };

  const savecategory = async () => {
    // Check for name and icon before proceeding
    if (!formdata.name) {
      showSideAlert("Name is not allowed to be empty", "info");
      return;
    }

    if (!dates.Image) {
      showSideAlert("Please add an image", "info");
      return;
    }

    try {
      // Upload image first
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

      if (!allowedExtensions.includes(fileExtension)) {
        showSideAlert("Only Images are allowed", "info");
        return;
      }

      const formdata2 = new FormData();
      formdata2.append("name", user?.name);
      formdata2.append("Image", dates.Image);

      const imageResult = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/uploadedImage`,
        formdata2,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      // Set the uploaded image URL in the formdata
      formdata.icon = imageResult.data;

      // Proceed with saving the category data
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset`,
        formdata,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Category Added successfully.",
      });

      // Reset the form and states
      setformdata({
        name: "",
        Created_by: user?.name,
        Asset_Type: 1,
        icon: null,
      });
      setfixedAssets([...fixedAssets, result.data]);
      setIsDialogOpen(false);
    } catch (error) {
      setIsDialogOpen(false);
      Swal.fire({
        icon: "error",
        title: `${error.response?.data.Message}`,
      });
      console.error("Error saving data:", error);
    }
  };

  const saveSubcategory = async () => {
    if (!formdata1.name || formdata1.name == "" || formdata1.name == " ") {
      showSideAlert("Enter SubCategory Name", "info");
      return;
    }
    if (!formdata1.name) {
      showSideAlert("Name is not allowed to be empty", "info");
      return;
    }

    if (formdata1.HSN && formdata1.HSN.length > 6) {
      showSideAlert("HSN value cannot exceed 6 digits", "info");
      return;
    }

    try {
      // Upload the image first
      if (dates.Image) {
        // Validate the file extension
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

        if (!allowedExtensions.includes(fileExtension)) {
          showSideAlert("Only Images are allowed", "info");
          return;
        }

        // Create FormData for image upload
        const formdata2 = new FormData();
        formdata2.append("name", user?.name);
        formdata2.append("Image", dates.Image);

        // Upload the image
        const imageResult = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Asset/uploadedImage`,
          formdata2,
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );

        // Set the uploaded image URL in formdata1
        formdata1.icon = imageResult.data;
      } else {
        formdata1.icon = selectedAsset.icon;
      }

      // Now submit the subcategory data
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/Subcategory`,
        formdata1,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "SubCategory Added successfully.",
      });
      // Reset formdata1 and states
      setformdata1({
        name: "",
        Created_by: user?.name,
        Group_Id: "",
        icon: null,
        Series: null,
        AMC: null,
        Depreciation_Method: null,
        UOM: null,
        HSN: null,
        itemType: null,
      });
      setfixedAssets((prevFixedAsset) => {
        return prevFixedAsset.map((asset) => {
          if (asset.id === parseInt(result.data.Group_Id)) {
            return {
              ...asset,
              subcategories: [...(asset?.subcategories || []), result.data],
            };
          }
          return asset;
        });
      });

      setSelectedAsset((prev) => {
        return {
          ...prev,
          subcategories: [...(prev?.subcategories || []), result.data],
        };
      });
      setDates((prevDates) => ({
        ...prevDates,
        Image: null,
      }));

      setIsDialogOpen1(false);
    } catch (error) {
      setIsDialogOpen1(false);
      Swal.fire({
        icon: "error",
        title: `${error.response?.data.Message}`,
      });
      console.error("Error saving subcategory:", error);
    }
  };

  const deleteColumn = (index) => {
    const newColumns = [...columns];
    newColumns.splice(index, 1);
    setColumns(newColumns);
  };
  const addColumn = (index) => {
    const newColumns = [...columns];
    if (newColumns?.length == 10) {
      showSideAlert("Can not add more than 10 fields", "warning");
      return;
    }
    newColumns.splice(index + 1, 0, {
      Field_Name: "",
      Field_Type: "TEXT",
      Field_Req: 0,
      Field_Attr: 0,
    });
    setColumns(newColumns);
  };
  const handleColumnChange = (index, field, value) => {
    const alphanumericValue = value.replace(/[^a-z0-9_]/gi, "").toUpperCase();
    const newColumns = [...columns];
    newColumns[index][field] = alphanumericValue;
    setColumns(newColumns);
  };
  const handleColumnChange2 = (value) => {
    setTemplateName(value?.toUpperCase());
  };
  const AssetsView = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/assetview`,
        {
          multi_loc: user?.branch,
          Asset_Type: 1,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setfixedAssets(result.data.Result);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const showallProduct = async (asset) => {
    console.log(asset, "asset");
    setClickedFixedsubIcon(asset.id);
    setClickedFixedsubname(asset.name);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/Productview`,
        {
          loc_code: user?.branch,
          Group_id: asset.id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setgroup(result.data.Result);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const router = useRouter();
  const Handleformexisting = (product, asset_id) => {
    if (!product) {
      toast({
        title: "Select Product To Update",
        variant: "destructive",
      });
      return;
    }
    router.push(
      `/autovyn/asset/assetview?product=${product?.id}&category=${asset_id}`
    );
  };
  const Handleformnew = (id, asset_id) => {
    console.log(id, asset_id, "sksksk");
    if (!id) {
      toast({
        title: "Select SubCategory To Add New Product",
        variant: "destructive",
      });
      return;
    }
    router.push(
      `/autovyn/asset/assetview?subcategory=${id}&category=${asset_id}`
    );
  };

  const handlechange = (name, value) => {
    setformdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const uploadsubimage = async (val) => {
    if (!dates.Image) {
      toast({
        title: "Select Image To Upload",
        variant: "destructive",
      });
      return;
    }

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

    if (!allowedExtensions.includes(fileExtension)) {
      toast({
        title: "Only Images are allowed",
        variant: "destructive",
      });
      return;
    }

    const formdata2 = new FormData();
    formdata2.append("name", user?.name);
    formdata2.append("Image", dates.Image);

    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/uploadedImage`,
        formdata2,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      if (val == 1) {
        setformdata((prev) => ({
          ...prev,
          icon: result.data,
        }));
      } else {
        setformdata1((prev) => ({
          ...prev,
          icon: result.data,
        }));
      }
      setasseticon(result.data);
      setsubasseticon(result.data);
      showSideAlert("Image Uploaded Successfully", "success");
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: `${error.response?.data.Message}`,
      });
      console.error("Error fetching data:", error);
    }
  };

  const handlecheckbox = (e) => {
    handleInputChange1(e.target.name, e.target.checked);
  };
  const [totalExpense, settotalExpense] = useState(null);
  const [popupdata, setPopupdata] = useState([]);
  const TransferData = async (product) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/MasterPoolingView`,
        {
          UTD: product,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      );
      settotalExpense(
        result.data.Asset_Pooling_Dtl.reduce((total, item) => {
          // Ensure that Final_Price is a number and not null
          return total + (item.Final_Price ? item.Final_Price : 0);
        }, 0)
      );
      setPopupdata(result.data.Asset_Pooling_Dtl);
      setIsDialogOpen4(true);
    } catch (err) {
      console.log(err);
    }
    // setIsDialogOpen(true);
  };
  const columns1 = [
    {
      Header: "Transfer Date",
      accessor: "Transfer_Date",
      Cell: ({ value }) => {
        if (!value) return ""; // Check for null or undefined value and return empty string

        const dateObj = new Date(value);

        if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

        const day = dateObj.getDate();
        const month = dateObj.toLocaleString("default", { month: "long" });
        const year = dateObj.getFullYear();
        const formattedDate = `${day} ${month} ${year}`;

        return formattedDate;
      },
    },
    { Header: "SRNo", accessor: "SerialNo" },
    { Header: "SubCategory", accessor: "SubCategory" },
    { Header: "Asset Name", accessor: "AssetName" },
    { Header: "Asset Description", accessor: "Asset_Description" },
    {
      Header: "Transfer Quantity",
      accessor: "Final_Asset_Issue_Qty",
      align: "right",
    },
    { Header: "Final Price", accessor: "Final_Price", align: "right" },
    { Header: "Transfer Remark", accessor: "Transfer_Remark" },
  ];
  const doubleclicked = (row) => {};

  const [formdata2, setformdata2] = useState({
    Name: [""],
    Type: "",
    Category: null,
    SubCategory: null,
    AssetProduct: null,
    TypeValue: null,
    Created_by: user?.name,
  });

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


  const handleInputChangeMonth = (name, value) => {
    const monthKey = name.split("_")[1]; 
    setPurchaseValues((prev) => ({
      ...prev,
      [monthKey]: value, 
    }));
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
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      // Show success message
      showSideAlert("Characteristic Added Successfully", "success");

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
      // Handle error
      toast({
        title: `${error.response?.data.message}`,
        variant: "destructive",
      });
      console.error("Error adding characteristic:", error);
    }
  };

  const Updatecharacter = async () => {
    console.log(formdata2, "formdata2");
    if (!formdata2.Name || formdata2.Name == "") {
      showSideAlert("Please Enter Atleast One Characteristic Names", "info");
      return;
    }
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
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      showSideAlert("Characteristic Updated Successfully", "success");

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
      toast({
        title: `${error.response?.data.message}`,
        variant: "destructive",
      });
      console.error("Error updating characteristic:", error);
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
            compcode: user?.Comp_Code,name:user?.name,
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

  useEffect(() => {
    if (subId) {
      fetchData();
    }
  }, [subId]);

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

  const handleNameChange = (type, index, newName) => {
    setGroupedCharacteristics((prev) => {
      const updatedNames = [...prev[type]];
      updatedNames[index] = newName; // Update the specific name
      return { ...prev, [type]: updatedNames }; // Return updated state
    });
  };

  const toggleMoreDetails = () => {
    setIsMoreDetailsOpen((prevState) => !prevState);
  };

  const toggleMothWisePurchase = async () => {
    console.log(subId, "subId");
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/ViewPurchaseMonth`,
        {
          subId: subId,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data, "akakaak");

      const updatedValues = result.data.reduce((acc, item) => {
        acc[item.Month] = item.Purchase_Value; // Use the Month as key
        return acc;
      }, {});

      setPurchaseValues(updatedValues);
    } catch (error) {
      console.error("Error sending data to backend:", error);
    }
    setIsDialogOpen6(true);
  };

  const itemtypeoption = [
    { value: "1", label: "Parts" },
    { value: "2", label: "Service" },
    { value: "3", label: "Capital Goods" },
  ];

  const ItemName = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/paymentmode`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data.UOM, "result.data.UOM");
      setUOMoption(result.data.UOM);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const SetPurchaseMonth = async () => {
    const values = Array.from({ length: 12 }, (_, index) => {
      const monthKey = String(index + 1).padStart(2, "0");
      return {
        Month: monthKey,
        Purchase_Value: purchaseValues[monthKey] || "", 
      };
    }).filter((item) => item.Purchase_Value.trim() !== ""); 

    try {
      const payload = {
        SubcategoryId: subId,
        purchaseData: values,
      };

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/AddPurchaseMonth`,
        payload,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      toast({
        title: `Purchase Value Set Successfully`,
        variant: "default",
      });
      setIsDialogOpen6(false);
    } catch (error) {
      console.error("Error sending data to backend:", error);
    }
  };

  return (
    <>
      <div className="w-full">
        <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
          <div className="flex flex-col sm:flex-row items-center justify-between py-1">
            <h1 className="flex items-center font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
              <AiOutlineAudit className="text-2xl mr-2" />
              FIXED ASSET MASTER
            </h1>
            <Button
              variant={"print"}
              onClick={() => window.history.back()}
            >
              Back
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-12">
          <div className="lg:col-span-12 shadow rounded-lg mt-1 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
            <div className="text-left m-2">
              <SmallTitle text="FIXED ASSET CATEGORIES" />
              <hr className="text-body-color mb-3" />
            </div>
            <div className="flex gap-10 p-4 overflow-x-scroll">
              {fixedAssets
                ?.sort((a, b) => a.name.localeCompare(b.name)) // Sort alphabetically by asset name
                .map((asset) => {
                  const IconComponent = asset.icon;
                  return (
                    <div key={asset.id} className="flex flex-col items-center">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-16 h-16 rounded flex items-center justify-center shadow bg-white dark:bg-primary dark:bg-opacity-10 cursor-pointer ${
                            clickedFixedIcon === asset.id
                              ? "border border-primary dark:border-white "
                              : ""
                          }`}
                          onClick={() => showSubgroup(asset)}
                          onDoubleClick={() => showdata(asset.id)}
                        >
                          <Image
                            src={`https://erp.autovyn.com/backend/fetch?filePath=${IconComponent}`}
                            alt="l"
                            height={50}
                            width={50}
                          />
                        </div>
                      </div>
                      <span
                        className={`text-center text-xs rounded font-bold mt-2 hover:text-primary cursor-pointer ${
                          clickedFixedname === asset.name
                            ? "text-primary dark:text-primary"
                            : ""
                        }`}
                        onClick={() => handleTemplete(asset)}
                      >
                        {asset.name.toUpperCase()}
                      </span>
                    </div>
                  );
                })}
              <div className="flex flex-col items-center cursor-pointer">
                <div
                  className="w-16 h-16 rounded bg-blue-200 flex items-center justify-center shadow bg-white dark:bg-primary dark:bg-opacity-10"
                  onClick={OnDoubleClick}
                >
                  <FaPlusCircle className="w-8 h-8 text-exit" />
                </div>
                <span className="text-center text-xs font-bold mt-2">ADD</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-12 shadow rounded-lg mt-1 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
            <div className="text-left m-2">
              <SmallTitle
                text={`${
                  selectedAsset?.name?.toUpperCase() || ""
                } SUB CATEGORIES`}
              />
              <hr className="text-body-color mb-3" />
            </div>
            <div className="flex gap-4 p-4 overflow-x-scroll">
              {selectedAsset?.subcategories
                ?.sort((a, b) => a.name.localeCompare(b.name)) // Sort subcategories alphabetically
                .map((asset, index) => {
                  const IconComponent = asset.icon;
                  return (
                    <div key={asset.id} className="flex flex-col items-center">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-14 h-14 rounded ${
                            clickedFixedsubIcon === asset.id
                              ? "border border-primary dark:border-white"
                              : ""
                          } flex items-center justify-center shadow bg-white dark:bg-primary dark:bg-opacity-10 cursor-pointer`}
                          onClick={() => showallProduct(asset)}
                        >
                          <Image
                            src={`https://erp.autovyn.com/backend/fetch?filePath=${IconComponent}`}
                            alt="l"
                            height={30}
                            width={40}
                          />
                        </div>
                      </div>
                      <span
                        className={`text-center text-xs font-bold hover:text-primary cursor-pointer ${
                          clickedFixedsubname === asset.name
                            ? "text-primary dark:text-primary"
                            : ""
                        }`}
                        onClick={() => {
                          handlesubgategory(asset, index);
                        }}
                      >
                        {asset.name.toUpperCase()}
                      </span>
                    </div>
                  );
                })}
              <div className="flex flex-col items-center cursor-pointer">
                <div
                  className="w-14 h-14 rounded bg-blue-200 flex items-center justify-center shadow bg-white dark:bg-primary dark:bg-opacity-10"
                  onClick={() => OnDoubleClick1(selectedAsset)}
                >
                  <FaPlusCircle className="w-6 h-6 text-exit" />
                </div>
                <span className="text-center text-xs font-bold">ADD</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-12 shadow rounded-lg mt-1 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
            <div className="text-left m-2">
              <SmallTitle
                text={`${selectedAsset?.name?.toUpperCase() || ""} PRODUCTS`}
              />
              <hr className="text-body-color mb-3" />
            </div>
            <div className="flex gap-4 p-2 overflow-x-scroll">
              {group
                ?.sort((a, b) => a.name.localeCompare(b.name)) // Sort products alphabetically by name
                .map((asset) => {
                  const IconComponent = asset.icon;
                  return (
                    <div key={asset.id} className="flex flex-col items-center">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-12 h-12 rounded flex items-center justify-center shadow bg-white dark:bg-primary dark:bg-opacity-10 cursor-pointer`}
                          onClick={() =>
                            Handleformexisting(asset, selectedAsset?.id)
                          }
                        >
                          <Image
                            src={`https://erp.autovyn.com/backend/fetch?filePath=${IconComponent?IconComponent:selectedAsset.icon}`}
                            alt="l"
                            height={50}
                            width={50}
                          />
                        </div>
                      </div>
                      <span className="text-center text-xs font-bold">
                        {asset.name.toUpperCase()} -(
                        <span className="text-save">{asset.Available}</span>)
                      </span>
                      <div className="">
                        {asset?.Pooled_asset && (
                          <Button
                            variant={"outline"}
                            size={"sm"}
                            onClick={() => TransferData(asset.id)}
                            className="mt-2"
                          >
                            Pooled Asset
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })}
              <div className="flex flex-col items-center cursor-pointer">
                <div
                  className="w-12 h-12 rounded bg-blue-200 flex items-center justify-center shadow bg-white dark:bg-primary dark:bg-opacity-10"
                  onClick={() =>
                    Handleformnew(clickedFixedsubIcon, selectedAsset?.id)
                  }
                >
                  <FaPlusCircle className="w-4 h-4 text-exit" />
                </div>
                <span className="text-center text-xs font-bold">NEW</span>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 items-center">
          <Dialog open={IsDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="w-[500px] max-w-screen-md xs:h-[400px] bg-off dark:bg-dark">
              <DialogHeader>
                <DialogTitle className="text-center">
                  <SmallTitle text="ADD CATEGORY" />
                </DialogTitle>
                <DialogDescription>
                  <div className="grid grid-cols-12 text-lg h-full ">
                    <div className=" lg:col-span-12 md:col-span-12 col-span-12 ">
                      <Ainput
                        type="text"
                        title="CATEGORY NAME"
                        name="name"
                        value={formdata.name}
                        handleInputChange={handlechange}
                      />
                    </div>
                    <div className="lg:col-span-12 md:col-span-12 col-span-12  ">
                      <label className="flex   capitalize text-xs font-bold mb-1">
                        Add Icon
                      </label>
                      <input
                        id="imageInput"
                        type="file"
                        title="upload Document"
                        name="uploadDoc"
                        onChange={(event) => handleFileChange(event)}
                        className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                      />
                    </div>
                    <div className="lg:col-span-12 md:col-span-12 col-span-12  ">
                      <Ainput
                        type="number"
                        title="DEPRECIATION RATE(%)"
                        name="DPRATE"
                        value={formdata.DPRATE}
                        handleInputChange={handleInputChange}
                      />
                    </div>

                    {/* <div className="lg:col-span-12 md:col-span-12 col-span-12 ">
                      <Button
                        variant={"outline"}
                        onClick={() => uploadsubimage(1)}
                        className=" text-xs w-full "
                      >
                        Upload Document
                      </Button>
                    </div> */}
                  </div>
                  <div className="lg:col-span-12 md:col-span-12 col-span-12 w-full flex justify-center mt-4">
                    <Button variant={"save"} onClick={savecategory}>
                      Save
                    </Button>
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>
        <div className="col-span-12 mt-2 items-center">
          <Dialog open={IsDialogOpen1} onOpenChange={setIsDialogOpen1}>
            <DialogContent className="w-[600px] max-w-screen-md xs:h-[700px] bg-off dark:bg-dark">
              <DialogHeader>
                <DialogTitle className="text-center">
                  <SmallTitle text="ADD SUB CATEGORY" />
                </DialogTitle>
                <DialogDescription>
                  <div className="grid grid-cols-12 text-lg h-full ">
                    <div className=" lg:col-span-12 md:col-span-12 col-span-12 ">
                      <Ainput
                        type="text"
                        title="CATEGORY NAME"
                        name="name"
                        disabled
                        className={"font-bold"}
                        value={subassetname}
                        handleInputChange={handleInputChange1}
                      />
                    </div>
                    <div className=" lg:col-span-12 md:col-span-12 col-span-12 ">
                      <Ainput
                        type="text"
                        title="SUB CATEGORY NAME"
                        name="name"
                        value={formdata1.name}
                        handleInputChange={handleInputChange1}
                      />
                    </div>

                    <div className=" lg:col-span-12 md:col-span-12 col-span-12 flex gap-x-4 px-4 ">
                      <Checkbox
                        checked={formdata1.Series}
                        onChange={handlecheckbox}
                        title="Maintain"
                        name="Series"
                      />
                      <label className="flex   capitalize text-xs font-bold  pt-2 ">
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
                      <label className="flex capitalize text-xs font-bold pt-2">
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
                    <div className="lg:col-span-12 md:col-span-12 col-span-12  ">
                      <label className="flex   capitalize text-xs font-bold mb-1">
                        Add Icon
                      </label>
                      <input
                        id="imageInput"
                        type="file"
                        title="upload Document"
                        name="uploadDoc"
                        onChange={(event) => handleFileChange(event)}
                        className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                      />
                    </div>
                    {/* <div className="lg:col-span-12 md:col-span-12 col-span-12 ">
                      <Button
                        variant={"outline"}
                        onClick={() => uploadsubimage(2)}
                        className=" text-xs w-full "
                      >
                        Upload Document
                      </Button>
                    </div> */}

                    <div className="lg:col-span-12 md:col-span-12 col-span-12 xs:col-span-12 mt-3">
                      <div className="text-left">
                        <div
                          className="flex justify-between items-center cursor-pointer"
                          onClick={toggleMoreDetails}
                        >
                          <SmallTitle text="MORE DETAILS" />
                          {/* Clickable text that toggles the details */}
                        </div>
                        <hr className="text-body-color my-2" />
                      </div>
                    </div>

                    {isMoreDetailsOpen && (
                      <>
                        <div className="lg:col-span-4 md:col-span-6 col-span-12 ml-2">
                          <Ainput
                            type="text"
                            title="HSN"
                            name="HSN"
                            value={formdata1.HSN}
                            handleInputChange={handleInputChange1}
                          />
                        </div>

                        <div className="lg:col-span-4 md:col-span-6 col-span-12 ml-2">
                          <SelectSearch
                            options={itemtypeoption}
                            title="Item Type"
                            name={"itemType"}
                            selectedValue={formdata1.itemType}
                            handleInputChange={handleInputChange1}
                          />
                        </div>
                        <div className="lg:col-span-4 md:col-span-6 col-span-12 ml-2">
                          <SelectSearch
                            name={"UOM"}
                            options={UOMoption}
                            title="UOM"
                            handleInputChange={handleInputChange1}
                            value={formdata1.UOM}
                          />
                        </div>
                      </>
                    )}
                  </div>
                  <div className="lg:col-span-12 md:col-span-12 col-span-12 w-full flex justify-center mt-4">
                    <Button variant={"save"} onClick={saveSubcategory}>
                      Save
                    </Button>
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>
        <div className="col-span-12 mt-2 items-center">
          <Dialog open={IsDialogOpen2} onOpenChange={setIsDialogOpen2}>
            <DialogContent className="w-3/12 items-start bg-off shadow-md dark:bg-dark">
              <DialogHeader>
                <DialogDescription>
                  <div className="h-[550px] overflow-x-scroll  rounded-lg dark:bg-primary dark:bg-opacity-10 p-3">
                    <div className="w-full">
                      <div className="lg:col-span-4 p-2 mb-4 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12 xs:col-span-12">
                        <div className="text-left">
                          <div className="flex justify-between items-center">
                            <SmallTitle text="FIXED ASSET CATEGORIES" />
                            <Button
                              type="button"
                              variant="update"
                              onClick={Updatecategory}
                            >
                              UPDATE
                            </Button>
                          </div>
                          <hr className="text-body-color my-2" />
                        </div>
                        <div className="grid grid-cols-12 gap-2">
                          <div className="lg:col-span-12 md:col-span-12 col-span-12 xs:col-span-12">
                            <Ainput
                              type="text"
                              title="OLD CATEGORY NAME"
                              name="name"
                              value={assetname}
                              disabled
                              className={"font-bold"}
                              handleInputChange={handleInputChange}
                            />
                          </div>

                          <div className="lg:col-span-12 md:col-span-12 col-span-12">
                            <Ainput
                              type="text"
                              title="NEW CATEGORY NAME"
                              name="name"
                              value={formdata.name}
                              handleInputChange={handleInputChange}
                            />
                          </div>
                          <div className="lg:col-span-12 md:col-span-12 col-span-12">
                            <Ainput
                              type="number"
                              title="DEPRECIATION RATE(%)"
                              name="DPRATE"
                              value={formdata.DPRATE}
                              handleInputChange={handleInputChange}
                            />
                          </div>

                          <div className="lg:col-span-12 md:col-span-12 col-span-12">
                            <label className="capitalize text-xs font-bold mb-1">
                              Change Icon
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
                          {/* <div className="w-16 h-16 rounded flex items-center justify-center shadow bg-white dark:bg-primary dark:bg-opacity-10 cursor-pointer ml-4">
                              <Image
                                src={`https://erp.autovyn.com/backend/fetch?filePath=${asseticon}`}
                                alt="icon"
                                height={50}
                                width={50}
                              />
                            </div> */}
                          {/* 
                          <div className="lg:col-span-12 md:col-span-12 col-span-12">
                            <Button
                              variant={"outline"}
                              onClick={() => uploadsubimage(1)}
                              className="text-xs w-full"
                            >
                              Upload Document
                            </Button>
                          </div> */}
                        </div>
                      </div>

                      <div className="flex justify-between items-center rounded-lg bg-white shadow-md dark:bg-dark px-2 py-2">
                        <SmallTitle text="ADD EXTRA FIELDS" />
                        <div className="flex gap-x-2 pr-4">
                          {/* <Button
                            type="button"
                            variant={"save"}
                            onClick={saveExpenseTemplate}
                          >
                            Save
                          </Button> */}
                        </div>
                      </div>
                      {columns.map((column, index) => (
                        <div
                          key={index}
                          className={`flex justify-between gap-3 mt-2 ${animationClass}`}
                        >
                          <input
                            type="text"
                            value={column.Field_Name}
                            onChange={(e) =>
                              handleColumnChange(
                                index,
                                "Field_Name",
                                e.target.value
                              )
                            }
                            placeholder={`Column ${index + 1}`}
                            required
                            className="flex h-9 w-full dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          />
                          <select
                            value={column.Field_Type}
                            onChange={(e) =>
                              handleColumnChange(
                                index,
                                "Field_Type",
                                e.target.value
                              )
                            }
                            className="flex h-9 w-full dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          >
                            <option value="TEXT">Text</option>
                            <option value="NUMBER">Number</option>
                            <option value="DATE">Date</option>
                          </select>
                          <select
                            value={column.Field_Req}
                            onChange={(e) =>
                              handleColumnChange(
                                index,
                                "Field_Req",
                                e.target.value
                              )
                            }
                            className="flex h-9 w-full dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          >
                            <option value={0}>Optional</option>
                          </select>

                          <div className="flex justify-center w-full">
                            <MdNoteAdd
                              type="button"
                              className="cursor-pointer h-6 w-full my-auto text-save"
                              onClick={() => addColumn(index)}
                            />
                            {column?.Field_Attr == 1 ? (
                              <MdDelete
                                type="button"
                                className="cursor-not-allowed  h-6 w-full my-auto "
                              />
                            ) : (
                              <MdDelete
                                type="button"
                                className="cursor-pointer h-6 w-full text-exit my-auto"
                                onClick={() => deleteColumn(index)}
                              />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>
        <div className="col-span-12 mt-2 items-center">
          <Dialog open={IsDialogOpen3} onOpenChange={setIsDialogOpen3}>
            <DialogContent className="w-[600px] max-w-screen-md xs:h-[700px] bg-off dark:bg-dark">
              <DialogHeader>
                <DialogTitle className="text-center">
                  <SmallTitle text="UPDATE SUB CATEGORY" />
                </DialogTitle>
                <DialogDescription>
                  <div className="lg:col-span-4 p-2 mb-4 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12 xs:col-span-12">
                    <div className="grid grid-cols-12 gap-2">
                      <div className="lg:col-span-12 md:col-span-12 col-span-12 xs:col-span-12">
                        <Ainput
                          type="text"
                          title="OLD SUBCATEGORY NAME"
                          name="name"
                          value={subasset}
                          disabled
                          className={"font-bold"}
                          handleInputChange={handlechange}
                        />
                      </div>

                      <div className="lg:col-span-12 md:col-span-12 col-span-12">
                        <Ainput
                          type="text"
                          title="NEW SUBCATEGORY NAME"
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
                      <div className="lg:col-span-12 md:col-span-12 col-span-12">
                        <label className="capitalize text-xs font-bold mb-1">
                          Change Icon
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

                      <div className="lg:col-span-12 md:col-span-12 col-span-12 w-full flex justify-center">
                        <Button
                          variant={"outline"}
                          onClick={Addcharacterisrtic}
                          className="w-full"
                        >
                          ADD characteristics
                        </Button>
                      </div>
                      <div className="lg:col-span-12 md:col-span-12 col-span-12 xs:col-span-12 ">
                        <div className="text-left">
                          <div
                            className="flex justify-between items-center cursor-pointer"
                            onClick={toggleMoreDetails}
                          >
                            <SmallTitle text="MORE DETAILS" />
                            {/* Clickable text that toggles the details */}
                          </div>
                          <hr className="text-body-color my-2" />
                        </div>
                      </div>

                      {isMoreDetailsOpen && (
                        <>
                          <div className="lg:col-span-4 md:col-span-6 col-span-12 ml-2">
                            <Ainput
                              type="text"
                              title="HSN"
                              name="HSN"
                              value={formdata1.HSN}
                              handleInputChange={handleInputChange1}
                            />
                          </div>

                          <div className="lg:col-span-4 md:col-span-6 col-span-12 ml-2">
                            <SelectSearch
                              options={itemtypeoption}
                              title="Item Type"
                              name={"itemType"}
                              selectedValue={formdata1.itemType}
                              handleInputChange={handleInputChange1}
                            />
                          </div>
                          <div className="lg:col-span-4 md:col-span-6 col-span-12 ml-2">
                            <SelectSearch
                              name={"UOM"}
                              options={UOMoption}
                              title="UOM"
                              handleInputChange={handleInputChange1}
                              value={formdata1.UOM}
                            />
                          </div>
                          <div className="lg:col-span-12 md:col-span-12 col-span-12 xs:col-span-12 mt-3">
                            <div className="text-left">
                              <div className="flex justify-between items-center cursor-pointer">
                                <Button
                                  variant={"outline"}
                                  onClick={toggleMothWisePurchase}
                                  className="w-full"
                                >
                                  Set Month Wise Purchase Value
                                </Button>
                                {/* Clickable text that toggles the details */}
                              </div>
                            </div>
                          </div>
                        </>
                      )}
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
          <Dialog open={isDialogOpen4} onOpenChange={setIsDialogOpen4}>
            <DialogContent className="w-full dark:bg-primaryop bg-off max-w-screen-xl xs:h-[700px]">
              <DialogHeader>
                <DialogTitle>Asset Transfers Details</DialogTitle>
                <hr className="bg-body-color" />
                <DialogDescription>
                  <div className="overflow-x-auto">
                    {/* Search Input */}
                    <DataTable
                      columns={columns1}
                      data={popupdata}
                      onRowDoubleClick={doubleclicked}
                    />
                    <h1 className="text-2xl text-end">
                      Total Expense : ₹ {totalExpense?.toFixed(2)}
                    </h1>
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
                                onClick={() =>
                                  handleEdit(type, names, TypeValue)
                                } // Pass TypeValue to handleEdit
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
                                      handleNameChange(
                                        type,
                                        idx,
                                        e.target.value
                                      )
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
        <div className="col-span-12 mt-2 items-center">
          <Dialog open={IsDialogOpen6} onOpenChange={setIsDialogOpen6}>
            <DialogContent className="w-[500px] max-w-screen-md xs:h-[600px] bg-off dark:bg-dark">
              <DialogHeader>
                <DialogTitle className="text-center">
                  <SmallTitle text="ADD MONTH WISE PURCHASE VALUE" />
                </DialogTitle>
                <DialogDescription>
                  <div className="lg:col-span-12 md:col-span-12 col-span-12 xs:col-span-12 ">
                    <table className="w-full border-collapse border border-gray-300 text-left">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="border border-gray-300 px-4 py-2">
                            Month
                          </th>
                          <th className="border border-gray-300 px-4 py-2">
                            Purchase Value
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {Array.from({ length: 12 }, (_, index) => {
                          const monthKey = String(index + 1).padStart(2, "0"); // e.g., "01", "02"
                          return (
                            <tr key={index}>
                              <td className="border border-gray-300 px-2 pb-2">
                                {monthKey}
                              </td>
                              <td className="border border-gray-300 px-2 pb-2">
                                <Ainput
                                  type="text"
                                  name={`purchaseValue_${monthKey}`}
                                  value={purchaseValues[monthKey] || ""} // Use purchaseValues
                                  handleInputChange={handleInputChangeMonth}
                                />
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                    <div className="flex justify-center mt-4">
                      <Button variant={"save"} onClick={SetPurchaseMonth}>
                        SET
                      </Button>
                    </div>
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </>
  );
}
