"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { CandidateSave } from "@/action/interview";
import AButton from "@/components/atoms/Buttton";
import Ainput from "@/components/atoms/Input";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import Eselect from "@/components/atoms/Eselect";
import { useRouter, useSearchParams } from "next/navigation";
import { Checkbox } from "antd";
import YNDynamicTable from "@/components/atoms/YNDynamicTable";
import { useFormData } from "./Context/FormDataContext";
import AinputDate from "@/components/atoms/dateInput";
import ProfileImageUploader from "./camera";
import { FaUsers } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Button } from "@/components/ui/button";

function RegistrationPage() {
  const fileInputRef = useRef(null);

  const user = useCurrentUser();
  const { formData1, setFormData1 } = useFormData({});
  const [previewUrl, setPreviewUrl] = useState("");
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  const router = useRouter();
  const initialData = {
    ppimg: "",
    cv: "",
    adhar: "",
    pancard: "",
    salslip: "",
    explett: "",
    NAME: formData1?.NAME ? formData1?.NAME : "",
    MOB_NO: formData1?.MOB_NO ? formData1?.MOB_NO : "",
    WHATSAPP_NO: "",
    EMAIL: formData1?.EMAIL ? formData1?.EMAIL : "",
    AADHAR_NO: "",
    FATHERS_NAME: "",
    MOTHERS_NAME: "",
    GENDER: "",
    ADDRESS: "",
    DOB: "",
    CITY: "",
    STATE: "",
    relCode: "",
    DESIGNATION: formData1?.DESIGNATION ? formData1?.DESIGNATION : "",
    LOC_CODE: formData1?.LOC_CODE ? formData1?.LOC_CODE : "",
    HIGH_QUAL: "",
    PASSING_PER: "",
    EXP_IN_YEAR: "",
    SOURCE_OF_REG: "",
    Emgy_No: "",
    Emgy_Mob_No: "",
    CURRENT_CTC: "",
    CATEGORY: "",
    CASTE: "",
    DRIVE: "",
    SKILLS: "",
    tranId: formData1?.TRAN_ID ? formData1?.TRAN_ID : "",
    Comp_code: "",
    COMP_KNOWN: "",
    EmpLang: [
      { UTD: 1, Emp_Language: "HINDI" },
      { UTD: 1, Emp_Language: "ENGLISH" },
      { UTD: 1, Emp_Language: "LOCAL/REGIONAL" },
      { UTD: 1, Emp_Language: "COMPUTER" },
    ],
    EmpExperience: [],
    EmpEdu: [
      { UTD: 1, Emp_Degree: "10th Std." },
      { UTD: 1, Emp_Degree: "12th Std." },
      { UTD: 1, Emp_Degree: "Graduation" },
      { UTD: 1, Emp_Degree: "P. Gradu." },
      { UTD: 1, Emp_Degree: "Diploma" },
      { UTD: 1, Emp_Degree: "ITI" },
      { UTD: 1, Emp_Degree: "MBA" },
      { UTD: 1, Emp_Degree: "B.E./B.Tech." },
      { UTD: 1, Emp_Degree: "Others" },
    ],
    EmpNominee: [
      { UTD: 1, Relation: "Father" },
      { UTD: 1, Relation: "Mother" },
      { UTD: 1, Relation: "Brother" },
      { UTD: 1, Relation: "Sister" },
      { UTD: 1, Relation: "Wife" },
      { UTD: 1, Relation: "Husband" },
      { UTD: 1, Relation: "Son" },
      { UTD: 1, Relation: "Daughter" },
    ],
  };
  const [SendFormData, setSendFormData] = useState(initialData);

  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [State, setState] = useState([]);
  const [Desg_Applying, setDesg_Applying] = useState([]);
  const [Branch_Applying, setBranch_Applying] = useState([]);
  const [Source, setSource] = useState([]);
  const [tableData, setTableData] = useState(SendFormData.EmpLang);
  const [tableDataedu, settableDataedu] = useState(SendFormData.EmpEdu);
  const [tableData1, setTableData1] = useState(SendFormData.EmpExperience);
  const [tableData1Family, setTableData1Family] = useState(
    SendFormData.EmpNominee
  );
  const [isOtherSelected, setIsOtherSelected] = useState(false);
  const searchParams = useSearchParams(); // Hook to get query parameters
  const v1 = searchParams.get("v1");
  let dataa = "";
  try {
    dataa = atob(v1);
    if (!v1 || v1 == "") {
      dataa = "{}";
    }
  } catch (e) {
    dataa = "{}";
  }
  const decodedParams = JSON.parse(dataa);
  const compcode = decodedParams.Comp_code;

  const [gender, setGender] = useState([
    { value: "Male", label: "Male" },
    { value: "Female", label: "Female" },
  ]);

  const relCode = [
    { value: "1", label: "HINDU" },
    { value: "2", label: "MUSLIMS" },
    { value: "3", label: "SIKH" },
    { value: "4", label: "CHRISTIAN" },
    { value: "5", label: "JAIN" },
    { value: "6", label: "BUDDHA" },
    { value: "7", label: "PERSIANS" },
  ];
  const CATEGORY = [
    { value: "1", label: "GEN." },
    { value: "2", label: "OBC" },
    { value: "3", label: "SC" },
    { value: "4", label: "ST" },
  ];

  const Emergency_Number = [
    { value: "Father", label: "Father" },
    { value: "Mother", label: "Mother" },
    { value: "Husband", label: "Husband" },
    { value: "Wife", label: "Wife" },
  ];

  useEffect(() => {
    if (formData1.empty == true) {
    } else {
      setFormData1({
        empty: false,
      });
      setSendFormData(initialData);
    }
  }, [formData1.empty]);

  function showSideAlert(message: any, type: any) {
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

  // file clearing--
  clearFile: () => {
    setFileName("");
    setPreviewUrl("");
    if (fileInputRef.current) {
      fileInputRef.current.value = ""; // ✅ this line actually clears the file input
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    const fieldName = e.target.name;

    if (!file) {
      showSideAlert(
        "No file selected. Please choose a file to upload.",
        "warning"
      );
      return;
    }

    const maxSizeInBytes = 1048576;
    const imageTypes = ["image/jpeg", "image/png"];
    const pdfTypes = ["application/pdf"];

    // Define what type is expected for each field
    const expectedTypes = {
      ppimg: imageTypes,
      adhar: imageTypes,
      pancard: imageTypes,
      salslip: imageTypes,
      cv: pdfTypes,
      explett: pdfTypes,
    };

    // Validate file type
    const allowedTypes = expectedTypes[fieldName];
    if (allowedTypes && !allowedTypes.includes(file.type)) {
      showSideAlert(
        `Invalid file type. Please upload a valid ${
          allowedTypes.includes("application/pdf") ? "PDF" : "image"
        } file.`,
        "warning"
      );
      e.target.value = "";
      return;
    }

    // Validate file size
    if (file.size > maxSizeInBytes) {
      showSideAlert("Please upload a file smaller than 1MB.", "warning");
      e.target.value = "";
      return;
    }

    // Set the file in state
    setSendFormData((prevData) => ({
      ...prevData,
      [fieldName]: file,
    }));
  };

  // mine preview

  useEffect(() => {
    console.log(SendFormData.ppimg.size);
  }, [SendFormData.ppimg]);
  useEffect(() => {
    if (SendFormData.MOB_NO.length == 10) {
      setSendFormData((prevData) => ({
        ...prevData,
        WHATSAPP_NO: SendFormData.MOB_NO,
      }));
    }
  }, [SendFormData.MOB_NO]);
  useEffect(() => {
    if (!user && !compcode) {
      router.push("/");
    }
    const fetchData = async () => {
      // Extract query parameters
      const compcode = decodedParams["Comp_code"];
      const tranIdParam = decodedParams["tran_id"];
      const locCodeParam = decodedParams["Loc_code"];
      const designation = decodedParams["designation"];
      if (compcode) {
        setFormData1((prevData) => ({
          ...prevData,
          empty: true,
        }));
      }
      setSendFormData((prevData) => ({
        ...prevData,
        tranId: tranIdParam ?? null,
        LOC_CODE: locCodeParam ?? null,
        Comp_code: compcode ?? null,
        DESIGNATION: designation ?? null,
      }));
      if (!tranIdParam) {
        return;
      }
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/interview/getonedata`,
          {
            TRAN_ID: tranIdParam,
          },
          {
            headers: {
              compcode: compcode ? compcode : user?.Comp_Code,
            },
          }
        );
        const data = response.data[0];
        if (data.ADDRESS) {
          Swal.fire({
            icon: "warning",
            title: "Wait",
            text: "Your record has been successfully submitted. Please wait for the HR executive to review and respond.",
          }).then(() => {
            router.push("/");
          });
          return;
        }
        setSendFormData((prevData) => ({
          ...prevData,
          NAME: data.NAME,
          LOC_CODE: data.LOC_CODE,
          DESIGNATION: data.DESIGNATION,
          MOB_NO: data.MOB_NO,
          EMAIL: data.EMAIL.trim(),
        }));
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    if (formData1?.TRAN_ID) {
    } else {
      fetchData();
    }
  }, [searchParams]);

  const getQueryParams = () => {
    if (typeof window === "undefined") return {};
    const params = new URLSearchParams(window.location.search);
    return {
      loc_code: params.get("Loc_code") || "",
      designation: params.get("designation") || "",
    };
  };

  useEffect(() => {
    const { loc_code, designation } = getQueryParams();
    if (formData1.TRAN_ID) {
    } else {
      setSendFormData((prevData) => ({
        ...prevData,
        LOC_CODE: loc_code,
        DESIGNATION: designation,
      }));
    }
  }, []);

  useEffect(() => {
    setSendFormData((prevData) => ({
      ...prevData,
      EmpLang: tableData,
      EmpExperience: tableData1,
      EmpEdu: tableDataedu,
      EmpNominee: tableData1Family,
    }));
  }, [tableData, tableData1, tableDataedu, tableData1Family]);

  useEffect(() => {
    fetchData1();
  }, []);

  const fetchData1 = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/interview/candreg`,
        null,
        {
          headers: {
            compcode: compcode ? compcode : user?.Comp_Code,
          },
        }
      );
      setState(response.data.states);
      setDesg_Applying(response.data.desg);
      setBranch_Applying(response.data.location);
      setSource(response.data.sources);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  function isValidAge(dob) {
    const today = new Date();
    const birthDate = new Date(dob);
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();

    if (
      monthDifference < 0 ||
      (monthDifference === 0 && today.getDate() < birthDate.getDate())
    ) {
      return age - 1; // Not had birthday this year, so subtract one from the calculated age
    }
    return age;
  }

  function validateEmploymentDates(employeeData) {
    const today = new Date().setHours(0, 0, 0, 0); // today's date without time

    for (const data of employeeData) {
      const fromDate = new Date(data.Emp_From_Date).setHours(0, 0, 0, 0);
      const toDate = new Date(data.Emp_To_Date).setHours(0, 0, 0, 0);

      if (fromDate > today) {
        showSideAlert(
          `From Date for ${data.Emp_Company} cannot be a future date.`,
          "warning"
        );
        return false;
      }

      if (toDate > today) {
        showSideAlert(
          `To Date for ${data.Emp_Company} cannot be a future date.`,
          "warning"
        );
        return false;
      }

      if (fromDate > toDate) {
        showSideAlert(
          `From Date should be earlier than or equal to To Date for ${data.Emp_Company}.`,
          "warning"
        );
        return false;
      }
    }

    return true; // Return true if all objects pass validation
  }
  const saveData = async () => {
    setIsLoading(true);
    try {
      console.log(tableData1);
      console.log(SendFormData, "checking sendFormdata for registration");

      if (!SendFormData.NAME) {
        showSideAlert(
          "Candidate Name is mandatory. Please fill it out.",
          "warning"
        );
        return;
      }
      if (!SendFormData.MOB_NO) {
        showSideAlert(
          "Mobile Number: is mandatory. Please fill it out.",
          "warning"
        );
        return;
      }
      // if (!validateMobile(SendFormData.MOB_NO)) {
      //   showSideAlert("Mobile Number: is IN-Valid", "warning");
      //   return;
      // }

      const mobileNo = SendFormData?.MOB_NO;

      if (mobileNo) {
        const mobileTrimmed = mobileNo.toString().trim();

        // Regex: Starts with 6-9 and followed by 9 digits
        const isValidMobile = /^[6-9][0-9]{9}$/.test(mobileTrimmed);

        if (!isValidMobile) {
          showSideAlert(
            "Invalid Mobile Number. It should be 10 digits starting with 6, 7, 8, or 9.",
            "warning"
          );
          return;
        }
      }
      if (!SendFormData.EMAIL) {
        showSideAlert("Email: is mandatory. Please fill it out.", "warning");
        return;
      }
      if (!validateEmail(SendFormData.EMAIL)) {
        showSideAlert(
          "Email is invalid or contains restricted characters",
          "warning"
        );
        return;
      }

      if (
        !SendFormData.AADHAR_NO ||
        SendFormData.AADHAR_NO.trim().length !== 12
      ) {
        showSideAlert("AADHAR_NO must be exactly 12 digits.", "warning");
        return;
      }
      if (!SendFormData.FATHERS_NAME) {
        showSideAlert(
          "FATHERS_NAME: is mandatory. Please fill it out",
          "warning"
        );
        return;
      }
      if (!SendFormData.MOTHERS_NAME) {
        showSideAlert(
          "MOTHERS_NAME:  is mandatory. Please fill it out",
          "warning"
        );
        return;
      }
      if (!SendFormData.GENDER) {
        showSideAlert("GENDER: is mandatory. Please fill it out", "warning");
        return;
      }
      if (!SendFormData.ADDRESS) {
        showSideAlert("ADDRESS: is mandatory. Please fill it out", "warning");
        return;
      }
      if (!SendFormData.ADDRESS) {
        showSideAlert("ADDRESS: is mandatory. Please fill it out.", "warning");
        return;
      }
      if (!SendFormData.CITY) {
        showSideAlert("CITY: is mandatory. Please fill it out.", "warning");
        return;
      }
      if (!SendFormData.STATE) {
        showSideAlert("STATE: is mandatory. Please fill it out.", "warning");
        return;
      }
      if (!SendFormData.relCode) {
        showSideAlert("Religion: is mandatory. Please fill it out.", "warning");
        return;
      }
      if (!SendFormData.CATEGORY) {
        showSideAlert("CATEGORY: is mandatory. Please fill it out.", "warning");
        return;
      }
      if (!SendFormData.CASTE) {
        showSideAlert("CASTE: is mandatory. Please fill it out.", "warning");
        return;
      }
      if (!SendFormData.DOB) {
        showSideAlert("DOB: is mandatory. Please fill it out.", "warning");
        return;
      }
      if (isValidAge(SendFormData.DOB) < 18) {
        showSideAlert("DOB: You must be at least 18 years old.", "warning");
        return;
      }
      if (!SendFormData.DESIGNATION) {
        showSideAlert(
          "DESIGNATION: is mandatory. Please fill it out.",
          "warning"
        );
        return;
      }
      if (!SendFormData.LOC_CODE) {
        showSideAlert("Branch: is mandatory. Please fill it out.", "warning");
        return;
      }
      if (!SendFormData.SKILLS) {
        showSideAlert("SKILLS: is mandatory. Please fill it out.", "warning");
        return;
      }
      if (!SendFormData.HIGH_QUAL) {
        showSideAlert(
          "HIGHEST QUALIFICATION: is mandatory. Please fill it out.",
          "warning"
        );
        return;
      }
      if (!SendFormData.PASSING_PER) {
        showSideAlert(
          "HIGHEST QUALIFICATION%: is mandatory. Please fill it out.",
          "warning"
        );
        return;
      }
      if (!SendFormData.EXP_IN_YEAR) {
        showSideAlert(
          "EXPERIENCE(YEARS): is mandatory. Please fill it out.",
          "warning"
        );
        return;
      }
      if (!SendFormData.CURRENT_CTC) {
        showSideAlert(
          "CURRENT_CTC: is mandatory. Please fill it out.",
          "warning"
        );
        return;
      }

      if (!SendFormData.SOURCE_OF_REG) {
        showSideAlert("SOURCE: is mandatory. Please fill it out.", "warning");
        return;
      }

      const EmMobileNo = SendFormData?.Emgy_Mob_No;
      if (EmMobileNo) {
        const mobileTrimmed = EmMobileNo.toString().trim();
        const isValidMobile = /^[6-9][0-9]{9}$/.test(mobileTrimmed);

        if (!isValidMobile) {
          showSideAlert(
            "Invalid Emergency Number. It should be 10 digits starting with 6, 7, 8, or 9.",
            "warning"
          );
          return;
        }
      }

      if (!SendFormData.Emgy_Mob_No) {
        showSideAlert(
          "Emergency Number: is mandatory. Please fill it out.",
          "warning"
        );
        return;
      }
      if (SendFormData.Emgy_Mob_No == SendFormData.MOB_NO) {
        showSideAlert(
          "Emergency Number can not be same as mobile No.",
          "warning"
        );
        return;
      }

      const formData = new FormData();
      // if (!SendFormData.ppimg) {
      //   showSideAlert("Please upload a Profile Image.: is mandatory. Please fill it out.", "warning");
      //   return;
      // }
      if (!SendFormData.cv) {
        showSideAlert(
          "Please upload a CV.: is mandatory. Please fill it out.",
          "warning"
        );
        return;
      }

      // if (!SendFormData.adhar) {
      //   showSideAlert("Please upload an Aadhar Card Image: is mandatory. Please fill it out.", "warning");
      //   return;
      // }
      if (validateEmploymentDates(tableData1)) {
        // Proceed if validation passes
      } else {
        return;
      }
      formData.append("ppimg", SendFormData.ppimg);
      formData.append("cv", SendFormData.cv);
      formData.append("adhar", SendFormData.adhar);
      formData.append("pancard", SendFormData.pancard);
      formData.append("salslip", SendFormData.salslip);
      formData.append("explett", SendFormData.explett);
      formData.append("NAME", SendFormData.NAME);
      formData.append("MOB_NO", SendFormData.MOB_NO);
      formData.append("WHATSAPP_NO", SendFormData.WHATSAPP_NO);
      formData.append("EMAIL", SendFormData.EMAIL);
      formData.append("AADHAR_NO", SendFormData.AADHAR_NO);
      formData.append("FATHERS_NAME", SendFormData.FATHERS_NAME);
      formData.append("MOTHERS_NAME", SendFormData.MOTHERS_NAME);
      formData.append("GENDER", SendFormData.GENDER);
      formData.append("ADDRESS", SendFormData.ADDRESS);
      formData.append("CITY", SendFormData.CITY);
      formData.append("STATE", SendFormData.STATE);
      formData.append("RELIGION", SendFormData.relCode);
      formData.append("DOB", SendFormData.DOB);
      formData.append("DESIGNATION", SendFormData.DESIGNATION);
      formData.append("LOC_CODE", SendFormData.LOC_CODE);
      formData.append("SOURCE_OF_REG", SendFormData.SOURCE_OF_REG);
      formData.append("Emgy_No", SendFormData.Emgy_No);
      formData.append("Emgy_Mob_No", SendFormData.Emgy_Mob_No);
      formData.append("SKILLS", SendFormData.SKILLS);
      formData.append("HIGH_QUAL", SendFormData.HIGH_QUAL);
      formData.append("PASSING_PER", SendFormData.PASSING_PER);
      formData.append("EXP_IN_YEAR", SendFormData.EXP_IN_YEAR);
      formData.append("CURRENT_CTC", SendFormData.CURRENT_CTC);
      formData.append("DRIVE", SendFormData.DRIVE);
      formData.append("CASTE", SendFormData.CASTE);
      formData.append("CATEGORY", SendFormData.CATEGORY);
      formData.append("EmpLang", JSON.stringify(SendFormData.EmpLang));
      formData.append(
        "EmpExperience",
        JSON.stringify(SendFormData.EmpExperience)
      );
      formData.append("EmpEdu", JSON.stringify(SendFormData.EmpEdu));
      formData.append("EmpNominee", JSON.stringify(SendFormData.EmpNominee));

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/interview/insertnewcandidate`,
        formData,
        {
          headers: {
            compcode: compcode ? compcode : user?.Comp_Code,
          },
        }
      );

      Swal.fire({
        icon: "success",
        title: "Success",
        text: "Data saved successfully.",
      });
      setSendFormData(initialData);
      document.getElementById("imageInput2").value = "";
      document.getElementById("imageInput3").value = "";
      document.getElementById("imageInput4").value = "";
      document.getElementById("imageInput5").value = "";
      document.getElementById("imageInput6").value = "";
      console.log("clearing file input");
      fileInputRef.current?.clearFile();
      // document.getElementById("imageInput1").value = "";
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: `${error?.response?.data.message}`,
      });
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const updatedata = async () => {
    console.log("sendformdata", SendFormData);
    setIsLoading(true);
    try {
      if (!SendFormData.NAME) {
        showSideAlert(
          "Candidate Name is mandatory. Please fill it out.",
          "warning"
        );
        return;
      }
      if (!SendFormData.MOB_NO) {
        showSideAlert(
          "Contact No: is mandatory. Please fill it out.",
          "warning"
        );
        return;
      }
      const mobileNo = SendFormData?.MOB_NO;

      if (mobileNo) {
        const mobileTrimmed = mobileNo.toString().trim();

        // Regex: Starts with 6-9 and followed by 9 digits
        const isValidMobile = /^[6-9][0-9]{9}$/.test(mobileTrimmed);

        if (!isValidMobile) {
          showSideAlert(
            "Invalid Mobile Number. It should be 10 digits starting with 6, 7, 8, or 9.",
            "warning"
          );
          return;
        }
      }
      if (!validateMobile(SendFormData.MOB_NO)) {
        showSideAlert("Mobile Number: is IN-Valid", "warning");
        return;
      }
      if (!SendFormData.EMAIL) {
        showSideAlert("Email: is mandatory. Please fill it out.", "warning");
        return;
      }
      if (!validateEmail(SendFormData.EMAIL)) {
        showSideAlert(
          "Email is invalid or contains restricted characters",
          "warning"
        );
        return;
      }
      if (
        !SendFormData.AADHAR_NO ||
        SendFormData.AADHAR_NO.trim().length !== 12
      ) {
        showSideAlert("AADHAR_NO must be exactly 12 digits.", "warning");
        return;
      }
      if (!SendFormData.FATHERS_NAME) {
        showSideAlert(
          "FATHERS_NAME: is mandatory. Please fill it out",
          "warning"
        );
        return;
      }
      if (!SendFormData.MOTHERS_NAME) {
        showSideAlert(
          "MOTHERS_NAME:  is mandatory. Please fill it out",
          "warning"
        );
        return;
      }
      if (!SendFormData.GENDER) {
        showSideAlert("GENDER: is mandatory. Please fill it out", "warning");
        return;
      }
      if (!SendFormData.ADDRESS) {
        showSideAlert("ADDRESS: is mandatory. Please fill it out", "warning");
        return;
      }
      if (!SendFormData.ADDRESS) {
        showSideAlert("ADDRESS: is mandatory. Please fill it out.", "warning");
        return;
      }
      if (!SendFormData.CITY) {
        showSideAlert("CITY: is mandatory. Please fill it out.", "warning");
        return;
      }
      if (!SendFormData.STATE) {
        showSideAlert("STATE: is mandatory. Please fill it out.", "warning");
        return;
      }
      if (!SendFormData.relCode) {
        showSideAlert("Religion: is mandatory. Please fill it out.", "warning");
        return;
      }
      if (!SendFormData.CATEGORY) {
        showSideAlert("CATEGORY: is mandatory. Please fill it out.", "warning");
        return;
      }
      if (!SendFormData.CASTE) {
        showSideAlert("CASTE: is mandatory. Please fill it out.", "warning");
        return;
      }
      if (!SendFormData.DOB) {
        showSideAlert("DOB: is mandatory. Please fill it out.", "warning");
        return;
      }
      if (isValidAge(SendFormData.DOB) < 18) {
        showSideAlert("DOB: You must be at least 18 years old.", "warning");
        return;
      }
      if (!SendFormData.DESIGNATION) {
        showSideAlert(
          "DESIGNATION: is mandatory. Please fill it out.",
          "warning"
        );
        return;
      }
      if (!SendFormData.LOC_CODE) {
        showSideAlert("Branch: is mandatory. Please fill it out.", "warning");
        return;
      }
      if (!SendFormData.SKILLS) {
        showSideAlert("SKILLS: is mandatory. Please fill it out.", "warning");
        return;
      }
      if (!SendFormData.HIGH_QUAL) {
        showSideAlert(
          "HIGHEST QUALIFICATION: is mandatory. Please fill it out.",
          "warning"
        );
        return;
      }
      if (!SendFormData.PASSING_PER) {
        showSideAlert(
          "HIGHEST QUALIFICATION%: is mandatory. Please fill it out.",
          "warning"
        );
        return;
      }
      if (!SendFormData.EXP_IN_YEAR) {
        showSideAlert(
          "EXPERIENCE(YEARS): is mandatory. Please fill it out.",
          "warning"
        );
        return;
      }
      // if (!SendFormData.CURRENT_CTC) {
      //   showSideAlert("CURRENT_CTC: is mandatory. Please fill it out.", "warning");
      //   return;
      // }

      if (!SendFormData.SOURCE_OF_REG) {
        showSideAlert("SOURCE: is mandatory. Please fill it out.", "warning");
        return;
      }
      if (!SendFormData.Emgy_No) {
        showSideAlert(
          "Emergency person Name: is mandatory. Please fill it out.",
          "warning"
        );
        return;
      }
      if (!SendFormData.Emgy_Mob_No) {
        showSideAlert(
          "Emergency Number: is mandatory. Please fill it out.",
          "warning"
        );
        return;
      }
      console.log("EmMobile No");

      const EmMobileNo = SendFormData.Emgy_Mob_No;
      if (EmMobileNo) {
        const mobileTrimmed = EmMobileNo.toString().trim();
        const isValidMobile = /^[6-9][0-9]{9}$/.test(mobileTrimmed);

        if (!isValidMobile) {
          showSideAlert(
            "Invalid Emergency Number. It should be 10 digits starting with 6, 7, 8, or 9.",
            "warning"
          );
          return;
        }
      }
      if (SendFormData.Emgy_Mob_No == SendFormData.MOB_NO) {
        showSideAlert(
          "Emergency Number can not be same as mobile No.",
          "warning"
        );
        return;
      }
      if (validateEmploymentDates(tableData1)) {
        // Proceed if validation passes
      } else {
        return;
      }
      const formData = new FormData();
      // if (!SendFormData.ppimg) {
      //   showSideAlert("Please upload a Profile Image.: is mandatory. Please fill it out.", "warning");
      //   return;
      // }
      if (!SendFormData.cv) {
        showSideAlert(
          "Please upload a CV.: is mandatory. Please fill it out.",
          "warning"
        );
        return;
      }

      // if (!SendFormData.adhar) {
      //   showSideAlert("Please upload an Aadhar Card Image: is mandatory. Please fill it out.", "warning");
      //   return;
      // }

      formData.append("ppimg", SendFormData.ppimg);
      formData.append("cv", SendFormData.cv);
      formData.append("adhar", SendFormData.adhar);
      formData.append("pancard", SendFormData.pancard);
      formData.append("salslip", SendFormData.salslip);
      formData.append("explett", SendFormData.explett);
      formData.append("NAME", SendFormData.NAME);
      formData.append("MOB_NO", SendFormData.MOB_NO);
      formData.append("WHATSAPP_NO", SendFormData.WHATSAPP_NO);
      formData.append("EMAIL", SendFormData.EMAIL);
      formData.append("AADHAR_NO", SendFormData.AADHAR_NO);
      formData.append("FATHERS_NAME", SendFormData.FATHERS_NAME);
      formData.append("MOTHERS_NAME", SendFormData.MOTHERS_NAME);
      formData.append("GENDER", SendFormData.GENDER);
      formData.append("ADDRESS", SendFormData.ADDRESS);
      formData.append("CITY", SendFormData.CITY);
      formData.append("STATE", SendFormData.STATE);
      formData.append("RELIGION", SendFormData.relCode);
      formData.append("DOB", SendFormData.DOB);
      formData.append("DESIGNATION", SendFormData.DESIGNATION);
      formData.append("LOC_CODE", SendFormData.LOC_CODE);
      formData.append("SOURCE_OF_REG", SendFormData.SOURCE_OF_REG);
      formData.append("Emgy_No", SendFormData.Emgy_No);
      formData.append("Emgy_Mob_No", SendFormData.Emgy_Mob_No);
      formData.append("SKILLS", SendFormData.SKILLS);
      formData.append("HIGH_QUAL", SendFormData.HIGH_QUAL);
      formData.append("PASSING_PER", SendFormData.PASSING_PER);
      formData.append("EXP_IN_YEAR", SendFormData.EXP_IN_YEAR);
      formData.append("CURRENT_CTC", SendFormData.CURRENT_CTC);
      formData.append("TRAN_ID", SendFormData.tranId);
      formData.append("DRIVE", SendFormData.DRIVE);
      formData.append("CASTE", SendFormData.CASTE);
      formData.append("CATEGORY", SendFormData.CATEGORY);
      formData.append("EmpLang", JSON.stringify(SendFormData.EmpLang));
      formData.append(
        "EmpExperience",
        JSON.stringify(SendFormData.EmpExperience)
      );
      formData.append("EmpEdu", JSON.stringify(SendFormData.EmpEdu));
      formData.append("EmpNominee", JSON.stringify(SendFormData.EmpNominee));

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/interview/updatenewcandidate`,
        formData,
        {
          headers: {
            compcode: compcode ? compcode : user?.Comp_Code,
          },
        }
      );
      Swal.fire({
        icon: "success",
        title: "Success",
        text: "Data saved successfully.",
      });
      setSendFormData(initialData);

      fileInputRef.current?.clearFile();
      document.getElementById("imageInput2").value = "";
      document.getElementById("imageInput3").value = "";
      document.getElementById("imageInput4").value = "";
      document.getElementById("imageInput5").value = "";
      document.getElementById("imageInput6").value = "";
      refreshPage1();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: `${error?.response?.data.message}`,
      });
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const validateMobile = (value: any) => {
    const regex = /^[0-9]{10}$/;
    return regex.test(value);
  };

  const validateAadhar = (value: any) => {
    const regex = /^[0-9]{12}$/;
    return regex.test(value);
  };
  const validateCurrectCTC = (value: any) => {
    const regex = /^[0-9]{1000000}$/;
    return regex.test(value);
  };

  const validateEmail = (value: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value);
  };

  const handleInput = (name: any, value: any) => {
    handleInputChange(name, value);
    let isValid = true;
    if (!value?.trim()) {
      isValid = true;
    } else if (name === "MOB_NO") {
      isValid = validateMobile(value);
    } else if (name === "AADHAR_NO") {
      isValid = validateAadhar(value);
    } else if (name === "CURRENT_CTC") {
      isValid = validateCurrectCTC(value);
    } else if (name === "EMAIL") {
      isValid = validateEmail(value);
    } else if (name === "Emgy_Mob_No") {
      isValid = validateMobile(value);
    }
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: value?.trim() ? !isValid : true,
    }));
  };

  const handleInputChange = (name: any, value: any) => {
    if (name == "SOURCE_OF_REG") {
      if (value?.toLowerCase() !== "co. reference") {
        setIsOtherSelected(false);
      } else {
        setIsOtherSelected(false);
      }
    }
    if (name === "PASSING_PER") {
      if (value > 100) {
        return;
      }
      const value1 = value.replace(/[^0-9.]/g, ""); // Allow only numbers and a decimal point
      const validValue =
        value1.split(".").length > 2
          ? value1.slice(0, value1.lastIndexOf("."))
          : value1; // Prevent multiple decimal points
      setSendFormData((prevState) => ({
        ...prevState,
        [name]: validValue,
      }));
    }
    if (name === "EXP_IN_YEAR") {
      if (value > 50) {
        return;
      }
      const value1 = value.replace(/[^0-9.]/g, ""); // Allow only numbers and a decimal point
      const validValue =
        value1.split(".").length > 2
          ? value1.slice(0, value1.lastIndexOf("."))
          : value1; // Prevent multiple decimal points
      setSendFormData((prevState) => ({
        ...prevState,
        [name]: validValue,
      }));
    } else {
      if (value?.includes("'")) {
        return;
      }
      if (name == "CURRENT_CTC") {
        const value1 = value.replace(/[^0-9.]/g, "");
        const validValue =
          value1.split(".").length > 2
            ? value1.slice(0, value1.lastIndexOf("."))
            : value1;

        if (validValue >= 0 && validValue <= 1000000000) {
          setSendFormData((prevState) => ({
            ...prevState,
            [name]: validValue,
          }));
        }
      } else {
        setSendFormData((prevData) => ({
          ...prevData,
          [name]: value,
        }));
      }
    }
  };
  const columnsShow2 = [
    "Language",
    "Understand (Y/N)",
    "Speak (Y/N)",
    "Read (Y/N)",
    "Write (Y/N)",
  ];
  const columns2 = [
    "Emp_Language",
    "Emp_Language_Understand",
    "Emp_Language_Speak",
    "Emp_Language_Read",
    "Emp_Language_Write",
  ];
  const constraints2 = {
    Emp_Language: { type: "TEXT", required: true, disabled: true, max: 25 },
    Emp_Language_Understand: { type: "Y/N", max: 1 },
    Emp_Language_Speak: { type: "Y/N", max: 1 },
    Emp_Language_Read: { type: "Y/N", max: 1 },
    Emp_Language_Write: { type: "Y/N", max: 1 },
  };

  const columnsShowFamily = [
    "Relation",
    "Member Name",
    "Qualification",
    "Profession",
    "Department",
  ];
  const columnsFamily = [
    "Relation",
    "Nominee_Name",
    "Member_Name",
    "Percentage",
    "Is_Minor",
  ];
  const constraintsFamily = {
    Relation: { type: "TEXT", required: true, disabled: true, max: 50 },
    Nominee_Name: { type: "TEXT", required: true, max: 50 },
    Member_Name: { type: "TEXT", max: 50 },
    Percentage: { type: "TEXT", max: 50 },
    Is_Minor: { type: "TEXT", max: 50 },
  };

  const columnsShow = [
    "Company",
    "Designation",
    "Responsibilities",
    "From",
    "To",
    "Settlement Done",
    "Salary",
    "Reason of leaving",
  ];
  const columns = [
    "Emp_Company",
    "Emp_Designation",
    "Emp_Responsibility",
    "Emp_From_Date",
    "Emp_To_Date",
    "Emp_Settlement_Done",
    "Emp_Drawn_Salary",
    "Emp_Leaving_Reason",
  ];
  const columnsEdu = [
    "Emp_Degree",
    "Emp_Board",
    "Emp_College",
    "Emp_Passing_year",
    "Emp_Percentage",
  ];
  const columnsShowEdu = [
    "Degree/Certification",
    "Board/University",
    "School/College",
    "Year of passing",
    "Percentage",
  ];
  const constraints = {
    Emp_Company: { type: "TEXT", required: true, max: 30 },
    Emp_Designation: { type: "TEXT", required: true, max: 30 },
    Emp_Responsibility: { type: "TEXT", max: 30 },
    Emp_From_Date: { type: "DATE", required: true },
    Emp_To_Date: { type: "DATE" },
    Emp_Settlement_Done: { type: "TEXT", max: 30 },
    Emp_Drawn_Salary: { type: "NUMBER", max: 11 },
    Emp_Leaving_Reason: { type: "TEXT", max: 30 },
  };
  const constraintsEdu = {
    Emp_Degree: { type: "TEXT", required: true, disabled: true, max: 30 },
    Emp_Board: { type: "TEXT", max: 30, required: true },
    Emp_College: { type: "TEXT", max: 30 },
    Emp_Passing_year: { type: "NUMBER", max: 4 },
    Emp_Percentage: { type: "NUMBER", max: 4 },
  };
  function refreshPage1() {
    location.reload();
  }

  return (
    <div className="grid grid-cols-12 bg-grey-200 bg-off dark:bg-primary dark:bg-opacity-10 ">
      <div className="col-span-12 w-full mt-0 p-0 shadow rounded-md  dark:bg-primary dark:bg-opacity-10 bg-white">
        <div className="rounded-t px-2 py-1 mb-1 w-full dark:bg-primary dark:bg-opacity-10">
          <div className="flex flex-col sm:flex-row items-center justify-between">
            <div className="flex">
              <FaUsers size={34} className="mt-1" title="Payroll" />
              <MediumTitle text="Candidate Registration Form" />
            </div>
            <div className="mt-2 sm:mt-0">
              {!SendFormData?.tranId && (
                // <AButton
                //   color="primary"
                //   text="Save"
                //   type="submit"
                //   onClick={saveData}
                // />
                <Button
                  variant={"save"}
                  onClick={saveData}
                  className="mr-2"
                  // disabled={SaveDisable}
                >
                  Save
                </Button>
              )}
              {SendFormData?.tranId && (
                // <AButton
                //   color="primary"
                //   text="submit"
                //   type="submit"
                //   onClick={updatedata}
                // />
                <Button variant={"update"} onClick={updatedata}>
                  SUMBIT
                </Button>
              )}
              <Button
                variant={"print"}
                onClick={() => history.back()}
                // disabled={SaveDisable}
              >
                Back
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div className="col-span-12 grid grid-cols-1 gap-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-2 shadow-lg  py-2 rounded mb-1 px-2 w-full dark:bg-primary dark:bg-opacity-10">
        <div className="col-span-1 md:col-span-2 lg:col-span-1">
          <Ainput
            redlabel="*"
            title={"Candidate Name:"}
            type={"text"}
            handleInputChange={handleInputChange}
            name={"NAME"}
            value={SendFormData.NAME}
            disabled={SendFormData?.tranId ? true : false}
            className="uppercase"
          />
        </div>

        <div className="col-span-1">
          <Ainput
            redlabel="*"
            type="tel"
            title="Mobile Number"
            name="MOB_NO"
            value={SendFormData.MOB_NO}
            handleInputChange={handleInput}
            errorMessage={errors.MOB_NO ? "Invalid mobile number" : ""}
            pattern="[0-9]*"
            onInput={(e) => {
              const value = e.target.value.replace(/\D/g, "");
              e.target.value = value.slice(0, 10);
            }}
            disabled={SendFormData?.tranId ? true : false}
          />
        </div>

        <div className="col-span-1">
          <Ainput
            redlabel="*"
            title="WhatsApp No.:"
            type="tel"
            handleInputChange={handleInputChange}
            name="WHATSAPP_NO"
            value={SendFormData?.WHATSAPP_NO.trim()}
            onInput={(e) => {
              const value = e.target.value.replace(/\D/g, "").slice(0, 10);
              e.target.value = value;
              handleInputChange(e);
            }}
            disabled={SendFormData?.tranId ? true : false}
          />
        </div>

        <div className="col-span-1">
          <Ainput
            redlabel="*"
            title={"Email:"}
            type="email"
            handleInputChange={handleInput}
            name={"EMAIL"}
            value={SendFormData.EMAIL.trim()}
            errorMessage={errors.EMAIL ? "Invalid Email Address" : ""}
            disabled={SendFormData?.tranId ? true : false}
          />
        </div>

        <div className="col-span-1">
          <Ainput
            redlabel="*"
            title={"Aadhar No.:"}
            type={"tel"}
            handleInputChange={handleInput}
            name={"AADHAR_NO"}
            value={SendFormData.AADHAR_NO}
            errorMessage={errors.AADHAR_NO ? "Invalid Aadhar number" : ""}
            onInput={(e) => {
              const value = e.target.value.replace(/\D/g, "").slice(0, 12);
              e.target.value = value;
              handleInput(e);
            }}
          />
        </div>

        <div className="col-span-1">
          <Ainput
            redlabel="*"
            title={"Father Name:"}
            type={"text"}
            handleInputChange={handleInputChange}
            name={"FATHERS_NAME"}
            value={SendFormData.FATHERS_NAME}
            className="uppercase"
          />
        </div>

        <div className="col-span-1">
          <Ainput
            redlabel="*"
            title={"Mother Name:"}
            type={"text"}
            handleInputChange={handleInputChange}
            name={"MOTHERS_NAME"}
            value={SendFormData.MOTHERS_NAME}
            className="uppercase"
          />
        </div>

        <div className="col-span-1">
          <Eselect
            h={"9"}
            redlabel="*"
            title={"Gender"}
            option={gender}
            handleInputChange={handleInputChange}
            name={"GENDER"}
            initialValue={SendFormData.GENDER}
          />
        </div>

        <div className="col-span-1">
          <Ainput
            redlabel="*"
            title={"Address:"}
            type={"text"}
            handleInputChange={handleInputChange}
            name={"ADDRESS"}
            value={SendFormData?.ADDRESS}
          />
        </div>

        <div className="col-span-1">
          <Ainput
            redlabel="*"
            title={"City:"}
            type={"text"}
            handleInputChange={handleInputChange}
            name={"CITY"}
            value={SendFormData?.CITY}
          />
        </div>

        <div className="col-span-1">
          <Eselect
            h={"9"}
            redlabel="*"
            title={"State:"}
            option={State}
            handleInputChange={handleInputChange}
            name={"STATE"}
            initialValue={SendFormData?.STATE}
          />
        </div>

        <div className="col-span-1">
          <Eselect
            h={"9"}
            redlabel="*"
            title={"Religion:"}
            option={relCode}
            handleInputChange={handleInputChange}
            name={"relCode"}
            initialValue={SendFormData?.relCode}
          />
        </div>
        <div className="col-span-1">
          <Eselect
            h={"9"}
            redlabel="*"
            title={"CATEGORY"}
            option={CATEGORY}
            handleInputChange={handleInputChange}
            name={"CATEGORY"}
            initialValue={SendFormData?.CATEGORY}
          />
        </div>
        <div className="col-span-1">
          <Ainput
            redlabel="*"
            title={"CASTE:"}
            type={"text"}
            handleInputChange={handleInputChange}
            name={"CASTE"}
            value={SendFormData?.CASTE}
          />
        </div>
        <div className="col-span-1">
          <Ainput
            redlabel="*"
            title={"DOB:"}
            type={"date"}
            handleInputChange={handleInputChange}
            name={"DOB"}
            value={SendFormData?.DOB}
          />
        </div>

        <div className="col-span-1">
          <Eselect
            h={"9"}
            redlabel="*"
            title="Designation Applying for"
            name="DESIGNATION"
            option={Desg_Applying}
            handleInputChange={handleInput}
            initialValue={SendFormData.DESIGNATION}
            onChange={(e) =>
              setSendFormData((prevData) => ({
                ...prevData,
                DESIGNATION: e.target.value,
              }))
            }
            disabled={SendFormData?.tranId ? true : false}
          />
        </div>

        <div className="col-span-1">
          <Eselect
            h={"9"}
            redlabel="*"
            title="Branch Applying for"
            name="LOC_CODE"
            option={Branch_Applying}
            initialValue={SendFormData?.LOC_CODE?.toString()}
            handleInputChange={handleInput}
            onChange={(e) =>
              setSendFormData((prevData) => ({
                ...prevData,
                LOC_CODE: e.target.value,
              }))
            }
            disabled={SendFormData?.tranId ? true : false}
          />
        </div>

        <div className="col-span-1">
          <Ainput
            redlabel="*"
            title={"Key Skills:"}
            type={"text"}
            handleInputChange={handleInputChange}
            name={"SKILLS"}
            value={SendFormData.SKILLS}
          />
        </div>

        <div className="col-span-1">
          <Ainput
            redlabel="*"
            title={"Highest Qualification:"}
            type={"text"}
            handleInputChange={handleInputChange}
            name={"HIGH_QUAL"}
            value={SendFormData?.HIGH_QUAL}
          />
        </div>
        <div className="col-span-1">
          <Ainput
            redlabel="*"
            title={"Highest Qualification %:"}
            type={"number"}
            handleInputChange={handleInputChange}
            name={"PASSING_PER"}
            value={SendFormData.PASSING_PER}
          />
        </div>
        <div className="col-span-1">
          <Ainput
            redlabel="*"
            title={"Experience(Years):"}
            type={"number"}
            handleInputChange={handleInputChange}
            name={"EXP_IN_YEAR"}
            value={SendFormData.EXP_IN_YEAR}
          />
        </div>

        <div className="col-span-1">
          <Ainput
            redlabel="*"
            title={"Current CTC:"}
            type={"number"}
            handleInputChange={handleInputChange}
            name={"CURRENT_CTC"}
            value={SendFormData.CURRENT_CTC}
          />
        </div>
        <div className="col-span-1">
          <Eselect
            h={"9"}
            redlabel="*"
            title={"Source:"}
            option={Source}
            handleInputChange={handleInputChange}
            name={"SOURCE_OF_REG"}
            initialValue={SendFormData.SOURCE_OF_REG}
          />
        </div>

        <div className="col-span-1">
          <div className="grid grid-cols-12 gap-1">
            <div className="col-span-12 md:col-span-6">
              <Eselect
                h={"9"}
                redlabel="*"
                title={"Emergency Number"}
                option={Emergency_Number}
                handleInputChange={handleInputChange}
                name={"Emgy_No"}
                initialValue={SendFormData.Emgy_No}
              />
            </div>
            <div className="col-span-12 md:col-span-6">
              <Ainput
                redlabel="*"
                title={"Number"}
                type={"number"}
                name={"Emgy_Mob_No"}
                value={SendFormData.Emgy_Mob_No}
                handleInputChange={handleInput}
                errorMessage={errors.Emgy_Mob_No ? "Invalid" : ""}
                pattern="[0-9]*"
                onInput={(e) => {
                  const value = e.target.value.replace(/\D/g, "");
                  e.target.value = value.slice(0, 10);
                }}
              />
            </div>
          </div>
        </div>

        <div className="col-span-1">
          <div
            className={`w-full transition-all duration-1000 ${
              isOtherSelected
                ? "max-h-40 opacity-100"
                : "max-h-0 opacity-0 overflow-hidden"
            }`}
          >
            {isOtherSelected && (
              <Ainput
                title="Remark"
                type="text"
                name="COMP_KNOWN"
                readOnly={SendFormData.COMP_KNOWN ? "readonly" : ""}
                value={SendFormData.COMP_KNOWN}
                handleInputChange={handleInputChange}
              />
            )}
          </div>
        </div>
      </div>
      <div className="col-span-12 w-full grid grid-cols-4 mb-2 gap-x-2">
        <div className="lg:col-span-1 col-span-4 space-y-2 shadow-lg rounded-md dark:bg-primary dark:bg-opacity-10 py-2 mt-3 px-2">
          <label className="text-gray-700 font-medium">Driving Skill</label>

          <div className="flex items-center">
            <Checkbox
              checked={SendFormData.DRIVE === "2"}
              onChange={() => handleInputChange("DRIVE", "2")}
              className="mr-2"
              name="DRIVE"
            />
            <label className="text-gray-700 font-medium" htmlFor="DRIVE2">
              2-Wheel Drive
            </label>
          </div>
          <div className="flex items-center">
            <Checkbox
              checked={SendFormData.DRIVE === "4"}
              onChange={() => handleInputChange("DRIVE", "4")}
              className="mr-2"
              name="DRIVE1"
            />
            <label className="text-gray-700 font-medium" htmlFor="DRIVE1">
              4-Wheel Drive
            </label>
          </div>
          <div className="flex items-center">
            <Checkbox
              checked={SendFormData.DRIVE === "1"}
              onChange={() => handleInputChange("DRIVE", "1")}
              className="mr-2"
              name="DRIVE2"
            />
            <label className="text-gray-700 font-medium" htmlFor="DRIVE2">
              Both
            </label>
          </div>
          <div className="flex items-center">
            <Checkbox
              checked={SendFormData.DRIVE === "0"}
              onChange={() => handleInputChange("DRIVE", "0")}
              className="mr-2"
              name="DRIVE2"
            />
            <label className="text-gray-700 font-medium" htmlFor="DRIVE2">
              None
            </label>
          </div>
        </div>
        <div className="lg:col-span-3 col-span-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 py-2 mt-3 px-2 shadow-lg rounded-md  dark:bg-primary dark:bg-opacity-10">
          <div className="col-span-1">
            {/* <span className="text-exit">*</span> */}
            {/* <label htmlFor="imageInput1" className="block mb-1 text-sm font-medium">
              Profile Image:
            </label>
            <input
              type="file"
              name="ppimg"
              id="imageInput1"
              accept="image/png, image/jpeg, image/jpg"
              className="border-0 px-1.5 py-1.5 bg-white dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
              onChange={handleFileChange}
            /> */}

            {/* <ProfileImageUploader title="Profile Image" name="ppimg" filechange={handleFileChange} /> */}
            <ProfileImageUploader
              title="Profile Image"
              id="imageInput1"
              name="ppimg"
              filechange={handleFileChange}
              ref={fileInputRef}
            />
          </div>
          <div className="col-span-1">
            {/* <span className="text-exit">*</span> */}
            <label htmlFor="image" className="block mb-1 text-sm font-medium">
              Aadhar Card:
            </label>
            <input
              type="file"
              name="adhar"
              id="imageInput3"
              // value={SendFormData.adhar}
              accept="image/png, image/jpeg, image/jpg"
              className=" border-0 px-1.5 py-1.5 bg-white dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
              onChange={handleFileChange}
            />
          </div>

          <div className="col-span-1">
            <label htmlFor="image" className="block mb-1 text-sm font-medium">
              PAN Card
            </label>
            <input
              type="file"
              name="pancard"
              id="imageInput4"
              // value={SendFormData.pancard}
              accept="image/png, image/jpeg, image/jpg"
              className=" border-0 px-1.5 py-1.5 bg-white dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
              onChange={handleFileChange}
            />
          </div>

          <div className="col-span-1">
            <label htmlFor="image" className="block mb-1 text-sm font-medium">
              Salary Slip:
            </label>
            <input
              type="file"
              name="salslip"
              id="imageInput5"
              // value={SendFormData.salslip}
              accept="image/png, image/jpeg, image/jpg"
              className=" border-0 px-1.5 py-1.5 bg-white dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
              onChange={handleFileChange}
            />
          </div>

          <div className="col-span-1">
            <label htmlFor="cv" className="block mb-1 text-sm font-medium">
              Update CV (PDF):<span className="text-exit">*</span>
            </label>
            <input
              type="file"
              name="cv"
              id="imageInput2"
              // value={SendFormData.cv}
              accept="application/pdf"
              className="border-0 px-1.5 py-1.5 bg-white dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
              onChange={handleFileChange}
            />
          </div>

          <div className="col-span-1">
            <label htmlFor="image" className="block mb-1 text-sm font-medium">
              Experience Letter(PDF):
            </label>
            <input
              type="file"
              name="explett"
              id="imageInput6"
              // value={SendFormData.explett}
              accept="application/pdf"
              className=" border-0 px-1.5 py-1.5 bg-white dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
              onChange={handleFileChange}
            />
          </div>
        </div>
      </div>
      <div className="col-span-12 overflow-x-auto mb-2 w-full   bg-white shadow-md rounded-lg shadow-primary dark:bg-dark px-6 py-2">
        Fill Your Language Details
        <YNDynamicTable
          AddBtn={true}
          columns={columns2}
          tableData={tableData}
          setTableData={setTableData}
          constraints={constraints2}
          columnsShow={columnsShow2}
        />
      </div>
      <div className="col-span-12 overflow-x-auto mb-2 mt-2 w-full   bg-white shadow-md rounded-lg shadow-primary dark:bg-dark px-6 py-2">
        Fill Your Education Details (type N/A if not applicable)
        <YNDynamicTable
          AddBtn={true}
          columns={columnsEdu}
          tableData={tableDataedu}
          setTableData={settableDataedu}
          constraints={constraintsEdu}
          columnsShow={columnsShowEdu}
        />
      </div>
      <div className="col-span-12 overflow-x-auto mb-2 mt-2 w-full   bg-white shadow-md rounded-lg shadow-primary dark:bg-dark px-6 py-2">
        Fill Your Work Experience Details
        <YNDynamicTable
          AddBtn={true}
          columns={columns}
          tableData={tableData1}
          setTableData={setTableData1}
          constraints={constraints}
          columnsShow={columnsShow}
        />
      </div>
      <div className="col-span-12 overflow-x-auto mb-2 mt-2 w-full   bg-white shadow-md rounded-lg shadow-primary dark:bg-dark px-6 py-2">
        Fill Your Family Details
        <YNDynamicTable
          AddBtn={true}
          columns={columnsFamily}
          tableData={tableData1Family}
          setTableData={setTableData1Family}
          constraints={constraintsFamily}
          columnsShow={columnsShowFamily}
        />
      </div>

      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
}

export default RegistrationPage;
