"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import AButton from "@/components/atoms/Buttton";
import Ainput from "@/components/atoms/Input";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import Eselect from "@/components/atoms/Eselect";
import DataTable from "@/components/Templates/interviewtable";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useFormData } from "../Context/FormDataContext";
import Link from "next/link";


// const columns = [
//   { Header: "SR", accessor: "TRAN_ID", align: "center" },
//   { Header: "Name", accessor: "NAME", align: "center" },
//   { Header: "Email", accessor: "EMAIL", align: "center" },
//   { Header: "MobileNo", accessor: "MOB_NO", align: "center" },
//   { Header: "Designation", accessor: "DESIGNATION", align: "center" },
//   { Header: "Location", accessor: "locationname", align: "center" },
// ];
function Page() {

  const user = useCurrentUser();
  const [tabledata, setTabledata] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [Desg_Applying, setDesg_Applying] = useState([])
  const [Branch_Applying, setBranch_Applying] = useState([])
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [Showsave, setShowsave] = useState()
  const { formData1, setFormData1 } = useFormData()
  const router = useRouter();


  const columns = [
    { Header: "SR", accessor: "TRAN_ID", align: "center" },
    { Header: "Name", accessor: "NAME", align: "center" },
    { Header: "Email", accessor: "EMAIL", align: "center" },
    { Header: "MobileNo", accessor: "MOB_NO", align: "center" },
    { Header: "Designation", accessor: "DESIGNATION", align: "center" },
    { Header: "Location", accessor: "locationname", align: "center" },
    {
      Header: "Actions",
      accessor: "actions",
      Cell: ({ row }) => (
        <Link href={"/autovyn/payroll/interview"}>
          <Button className="h-7 w-28" variant={"save"} onClick={() => handleButtonClick(row.original)}>
            Registration
          </Button>
        </Link>
      ),
      align: "center",
    },
  ];

  const handleButtonClick = (rowData) => {
    // NextTopLoader.start();
    // router.push("/autovyn/payroll/interview");
    setFormData1({
      TRAN_ID: rowData.TRAN_ID,
      NAME: rowData.NAME,
      MOB_NO: rowData.MOB_NO,
      EMAIL: rowData.EMAIL,
      DESIGNATION: rowData.DESIGNATION,
      LOC_CODE: rowData.LOC_CODE
    })
  };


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


  const [SendFormData, setSendFormData] = useState({
    TRAN_ID: "",
    NAME: "",
    MOB_NO: "",
    EMAIL: "",
    DESIGNATION: "",
    LOC_CODE: "",
  });

  const [TranId, setTranId] = useState()




  useEffect(() => {
    fetchData();
    fetchData1();
  }, []);

  const fetchData1 = async () => {
    setIsLoading(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/interview/gethrentry`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setTabledata(response.data);
    } catch (error) {
      console.error("Error:", error);
    }
    finally {
      setIsLoading(false);
    }
  };

  const fetchData = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/interview/candreg`,
        null,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          }
        }
      );
      setDesg_Applying(response.data.desg);
      setBranch_Applying(response.data.location);

    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };


  const saveData = async () => {
    try {
      if (!SendFormData.NAME) {
        showSideAlert("Candidate Name is mandatory. Please fill it out.", "warning");
        return;
      }
      if (!SendFormData.MOB_NO) {
        showSideAlert("Contact No: is mandatory. Please fill it out.", "warning");
        return;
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
        showSideAlert("Email is invalid or contains restricted characters", "warning");
        return;
      }
      if (!SendFormData.DESIGNATION) {
        showSideAlert("DESIGNATION: is mandatory. Please fill it out.", "warning");
        return;
      }
      if (!SendFormData.LOC_CODE) {
        showSideAlert("Branch: is mandatory. Please fill it out.", "warning");
        return;
      }
      setIsLoading(true);
      const response = await axios.post(`${process.env.NEXT_PUBLIC_URL}/interview/insertnewcandidatehr`, SendFormData, {
        headers: {
          compcode: user?.Comp_Code,name:user?.name,
        },
      });
      Swal.fire({
        icon: 'success',
        title: 'Success',
        text: 'Data saved successfully.',
      });
      fetchData1()
      setSendFormData({
        TRAN_ID: "",
        NAME: "",
        MOB_NO: "",
        EMAIL: "",
        DESIGNATION: "",
        LOC_CODE: "",
      })
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Please check the form.'
      });
      console.error("Error:", error);
    }
    finally {
      setIsLoading(false);
    }
  };


  const updatedata = async () => {
    try {
      if (!SendFormData.NAME) {
        showSideAlert("Candidate Name is mandatory. Please fill it out.", "warning");
        return;
      }
      if (!SendFormData.MOB_NO) {
        showSideAlert("Contact No: is mandatory. Please fill it out.", "warning");
        return;
      }
      if (!validateMobile(SendFormData.MOB_NO)) {
        showSideAlert("Mobile Number: is IN-Valid", "warning");
        return;
      }
      if (!SendFormData.EMAIL) {
        showSideAlert("Email: is mandatory. Please fill it out.", "warning");
        return;
      }
      // if (!validateEmail(SendFormData.EMAIL)) {
      //   showSideAlert("Email is invalid or contains restricted characters", "warning");
      //   return;
      // }
      if (!SendFormData.DESIGNATION) {
        showSideAlert("DESIGNATION: is mandatory. Please fill it out.", "warning");
        return;
      }
      if (!SendFormData.LOC_CODE) {
        showSideAlert("Branch: is mandatory. Please fill it out.", "warning");
        return;
      }
      setIsLoading(true);
      const response = await axios.post(`${process.env.NEXT_PUBLIC_URL}/interview/hrformupdate`, SendFormData, {
        headers: {
          compcode: user?.Comp_Code,name:user?.name,
        },
      });

      Swal.fire({
        icon: 'success',
        title: 'Success',
        text: 'Data Update successfully.',
      });
      fetchData1()
      setSendFormData({
        TRAN_ID: "",
        NAME: "",
        MOB_NO: "",
        EMAIL: "",
        DESIGNATION: "",
        LOC_CODE: "",
      })
      setShowsave(false)
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Please check the form.'
      });
      console.error("Error:", error);
    }
    finally {
      setIsLoading(false);
    }
  };





  const validateMobile = (value: any) => {
    const regex = /^[0-9]{10}$/;
    return regex.test(value);
  };




  const validateEmail = (value: string) => {
    const regex = /^[^\s@'"`;,]+@[^\s@'"`;,]+\.[^\s@'"`;,]+$/;
    return regex.test(value);
  };


  const handleInput = (name: any, value: any) => {
    handleInputChange(name, value);
    let isValid = true;
    if (!value?.trim()) {
      isValid = true;
    } else if (name === "MOB_NO") {
      isValid = validateMobile(value);
    }
    else if (name === "EMAIL") {
      isValid = validateEmail(value);
    }
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: value?.trim() ? !isValid : true,
    }));
  };




  const handleInputChange = (name: any, value: any) => {
    setSendFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }


  const handleRowClick = (rowId, rowData) => {
    setTranId(rowData.TRAN_ID)
  };

  const handleDoubleClick = (rowId, rowData) => {
    setSendFormData((prevData) => ({
      ...prevData,
      TRAN_ID: rowData.TRAN_ID,
      NAME: rowData.NAME,
      MOB_NO: rowData.MOB_NO,
      EMAIL: rowData.EMAIL,
      DESIGNATION: rowData.DESIGNATION,
      LOC_CODE: rowData.LOC_CODE
    }));
    setShowsave(true)
  };




  const handlereject = async () => {

  };

  const sendwhatsapp1 = async () => {
    try {
      if (!selectedrowdata?.length) {
        showSideAlert("Please select the candidate to send Message", "warning");
        return;
      }
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/interview/sendwhatsapp`,
        {
          tran_id: selectedrowdata.map(item => item?.id).join(', '),
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      Swal.fire({
        icon: 'success',
        title: 'Success',
        text: 'Message sent successfully',
      });
      fetchData1();
      setsellectedrowdata([]);
    } catch (error) {
      console.log("Response Data:", error.response.data);
    }
  };


  return (
    <div>
      <div className="w-full mt-0 p-0 shadow-signUp rounded-md dark:bg-primary dark:bg-opacity-10">
        <div className="rounded-t bg-white mb-1 px-4 py-1 w-full dark:bg-primary dark:bg-opacity-10">
          <div className="flex flex-col sm:flex-row items-center justify-between">
            <h1 className="block uppercase text-xs sm:text-sm md:text-lg lg:text-xl font-bold mb-2 sm:mb-0">
              HR Registration Form
            </h1>
            <div className="mt-2 sm:mt-0">

            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 p-2 sm:flex-row sm:flex-wrap  ">
          <div className="flex-1 min-w-[200px] ">
            <Ainput
              title={"Candidate Name:"}
              type={"text"}
              handleInputChange={handleInputChange}
              name={"NAME"}
              value={SendFormData.NAME}
            />
          </div>

          <div className="flex-1 min-w-[200px]">
            <Ainput
              type="tel"
              title="Mobile Number"
              name="MOB_NO"
              value={SendFormData.MOB_NO}
              handleInputChange={handleInput}
              errorMessage={errors.MOB_NO ? "Invalid mobile number" : ""}
              pattern="[0-9]*"
              onInput={(e) => {
                const value = e.target.value.replace(/\D/g, '');
                e.target.value = value.slice(0, 10);
              }}
            />
          </div>

          <div className="flex-1 min-w-[200px]">
            <Ainput
              title={"Email:"}
              type="email"
              handleInputChange={handleInput}
              name={"EMAIL"}
              value={SendFormData.EMAIL.trim()}
              errorMessage={errors.EMAIL ? "Invalid Email Address" : ""}
            />
          </div>

          <div className="flex-1 min-w-[200px]">
            <Eselect
              title="Designation Applying for"
              name="DESIGNATION"
              h={"9"}
              option={Desg_Applying}
              handleInputChange={handleInput}
              initialValue={SendFormData.DESIGNATION}
              onChange={(e) =>
                setSendFormData((prevData) => ({
                  ...prevData,
                  DESIGNATION: e.target.value,
                }))
              }
            />
          </div>

          <div className="flex-1 min-w-[200px]">
            <Eselect
              title="Branch Applying for"
              name="LOC_CODE"
              h={"9"}
              option={Branch_Applying}
              initialValue={SendFormData?.LOC_CODE?.toString()}
              handleInputChange={handleInput}
              onChange={(e) =>
                setSendFormData((prevData) => ({
                  ...prevData,
                  LOC_CODE: e.target.value,
                }))
              }
            />
          </div>
          <div className="flex-1 min-w-[200px]">
            {!Showsave &&
              <Button variant="save" className="mt-5" onClick={saveData} >add</Button>}
            {Showsave &&
              <Button variant="update" className="mt-5" onClick={updatedata} >Update</Button>}
          </div>
        </div>

      </div>
      <div className="p-2 shadow-signUp rounded-md mt-2 dark:bg-primary dark:bg-opacity-10">   <div className="col-span-12">
        <div className="p-1">
          <DataTable
            selectValue="TRAN_ID"
            onRowClick={handleRowClick}
            onRowDoubleClick={handleDoubleClick}
            setSelectedRows={setsellectedrowdata}
            selectedRows={selectedrowdata}
            columns={columns}
            data={tabledata}
            handleapprove={sendwhatsapp1}
            handlereject={handlereject}
            onlyOnecheck={false}
            ischeckbox={true}
            height={"330px"}
          />
        </div>
      </div >
        <div className="flex pb-2">
          <div className="mt-2">
            <AButton color="save" text="send msg" type="submit" onClick={sendwhatsapp1} />
          </div>
          <div className="bg-blue-100 border border-blue-500 text-blue-700 dark:bg-primary dark:bg-opacity-10 shadow-xl mt-2 px-4 py-3 rounded relative w-80">
            <strong className="font-bold">Notice:</strong>
            <span className="block sm:inline">The filled form has been transferred to the resume bank.</span>
            <span className="absolute top-0 bottom-0 right-0 px-4 py-3">
              <svg className="fill-current h-6 w-6 text-blue-500" role="button" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M14.59 5.41L13.17 4l-6 6 6 6 1.41-1.41L9.83 10z" /></svg>
            </span>
          </div>
        </div>
      </div>


      <HashloaderComponent isLoading={isLoading} />
    </div>


  );
}

export default Page;

