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
import AinputDate from "@/components/atoms/dateInput";
import { FaUsers } from "react-icons/fa";

function Page() {
  const dropdowndata = [
    { value: "1", label: "BrithDay" },
    { value: "2", label: "Work Anniversary" },
    { value: "3", label: "Marriage Anniversary" },
  ];
  const [tabledata, setTabledata] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const router = useRouter();
  const user = useCurrentUser();

  function formatDate(dateString) {
    const [year, month, day] = dateString.split("-");
    return `${day}/${month}/${year}`;
  }

  const columns = [
    { Header: "Emp. Code", accessor: "empcode" },
    { Header: "Emp. Name", accessor: "empname" },
    { Header: "Location", accessor: "branch" },
    { Header: "Emp. Designation", accessor: "employeedesignation" },

    { Header: "Department", accessor: "labeldivision" },
    { Header: "DOB", accessor: "dob" },
    { Header: "DOJ", accessor: "currentjoindate" },
    { Header: "DOM", accessor: "dom" },
    { Header: "Mobile No.", accessor: "mobileno", align: "center" },

    // {
    //   Header: "Actions",
    //   accessor: "actions",
    //   Cell: ({ row }) => (
    //     <Link href={`/autovyn/payroll/interview`}>
    //     <Button className="h-7 w-28" variant={"save"} onClick={() => handleButtonClick(row.original)}>
    //      Registration
    //     </Button>
    //     </Link>
    //   ),
    //   align: "center",
    // },
  ];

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

  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [Empcode, setEmpcode] = useState();

  const [dates, setDates] = useState({
    DATE_FROM: currentDate,
    DATE_TO: currentDate,
    occasion: "1",
  });

  useEffect(() => {
    fatchemployee(1);
    setDates((prev) => ({
      ...prev,
      occasion: "1",
    }));
  }, [dates?.DATE_TO]);

  const fatchemployee = async (data) => {
    console.log(data, "datadatadata");
    setIsLoading(true);
    setsellectedrowdata([]);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/pot_cust/getsendwishemp`,
        {
          // datefrom:dates?.DATE_FROM,
          date: dates?.DATE_TO,
          // occasion:dates?.occasion
          occasion: `${data}`,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response.data, "response");
      setTabledata(response.data.Result);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInput = (name: any, value: any) => {
    setDates((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRowClick = (rowId, rowData) => {
    console.log("Row Data:", rowData);
    setEmpcode(rowData?.empcode);
  };

  const handleDoubleClick = (rowId, rowData) => {
    console.log("Row Data:", rowData);
  };

  const sendwhatsapp = async () => {
    const a = selectedrowdata.map((item) => item?.id).join(", ");
    console.log(a, "seelecer");
    try {
      if (!selectedrowdata?.length) {
        showSideAlert("Please select the candidate to send Message", "warning");
        return;
      }
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/pot_cust/sendwishonwhatsapp`,
        {
          empcodes: selectedrowdata.map((item) => item?.id).join(", "),
          date: dates?.DATE_TO,
          occasion: dates?.occasion,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response, "response");
      Swal.fire({
        icon: "success",
        title: "Success",
        text: "Message sent successfully",
      });
      setsellectedrowdata([]);
      fatchemployee(1);
    } catch (error) {
      console.log("Response Data:", error.response.data);
    }
  };

  const birthday = () => {
    fatchemployee(1);
    setDates((prev) => ({
      ...prev,
      occasion: "1",
    }));
  };

  const workanniversary = () => {
    fatchemployee(2);
    setDates((prev) => ({
      ...prev,
      occasion: "2",
    }));
  };

  const anniversary = () => {
    fatchemployee(3);
    setDates((prev) => ({
      ...prev,
      occasion: "3",
    }));
  };

  return (
    <div>
      <div className="w-full mt-0 p-0 shadow-signUp rounded-md dark:bg-primary dark:bg-opacity-10">
        <div className="rounded-t bg-white mb-1 px-4 py-1 w-full dark:bg-primary dark:bg-opacity-10">
          <div className="flex flex-col sm:flex-row items-center justify-between">
            <h1 className="block uppercase text-xs sm:text-sm md:text-lg lg:text-xl font-bold mb-2 sm:mb-0">
              <div className="flex gap-2 justify-content-center">
                <FaUsers size={34} title="Payroll" />
                wellwish{" "}
                {dates?.occasion == "1"
                  ? "birthday"
                  : dates?.occasion == "2"
                  ? "work anniversary"
                  : "anniversary"}
              </div>
            </h1>
            <div className="mt-2 sm:mt-0">
              <Button
                variant={"print"}
                onClick={() => history.back()}
                className="flex ms-auto"
              // disabled={SaveDisable}
              >
                Back
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 p-2 sm:flex-row sm:flex-wrap  ">
          <div className="flex-1 min-w-[150px] max-w-96 md:max-w-52 lg:max-w-60">
            <AinputDate
              title="DATE"
              type="date"
              name="DATE_TO"
              value={dates?.DATE_TO}
              handleInputChange={handleInput}
            />
          </div>

          <div className="flex min-w-28 max-w-28">
            <Button
              variant="save"
              className="lg:mt-6 md:mt-6 w-full"
              onClick={birthday}
            >
              birthday
            </Button>
          </div>
          <div className="flex min-w-36 max-w-36">
            <Button
              variant="save"
              className="lg:mt-6 md:mt-6 w-full"
              onClick={anniversary}
            >
              anniversary
            </Button>
          </div>
          <div className="flex min-w-48 max-w-48">
            <Button
              variant="save"
              className="lg:mt-6 md:mt-6 w-full"
              onClick={workanniversary}
            >
              work anniversary
            </Button>
          </div>
        </div>
      </div>
      <div className="p-2 shadow-signUp rounded-md mt-2 dark:bg-primary dark:bg-opacity-10">
        {" "}
        <div className="col-span-12">
          <div className="p-1">
            <DataTable
              selectValue="empcode"
              onRowClick={handleRowClick}
              onRowDoubleClick={handleDoubleClick}
              setSelectedRows={setsellectedrowdata}
              selectedRows={selectedrowdata}
              columns={columns}
              data={tabledata}
              onlyOnecheck={false}
              ischeckbox={true}
              height={"350px"}
            />
          </div>
        </div>
        <div className="flex pb-2">
          <div className="mt-2">
            <AButton
              color="save"
              text="send msg"
              onClick={sendwhatsapp}
              type="submit"
            />
          </div>
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
}

export default Page;

// "use client";
// import { useCurrentUser } from "@/app/hooks/use-current-user";
// import AButton from "@/components/atoms/Buttton";
// import Ainput from "@/components/atoms/Input";
// import axios from "axios";
// import { useEffect, useRef, useState } from "react";
// import Swal from "sweetalert2";
// import HashloaderComponent from "@/components/Templates/hashloader";
// import Eselect from "@/components/atoms/Eselect";
// import DataTable from "@/components/Templates/interviewtable";
// import { Button } from "@/components/ui/button";
// import { useRouter } from "next/navigation";

// function Page() {

//     const dropdowndata = [
//         {value:'1',label:'BrithDay'},
//         {value:'2',label:'Work Anniversary'},
//         {value:'3',label:'Marriage Anniversary'}
//     ]
//   const [tabledata, setTabledata] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [selectedrowdata, setsellectedrowdata] = useState([]);
//   const router = useRouter();
//  const user=useCurrentUser()

//  function formatDate(dateString) {
//     const [year, month, day] = dateString.split('-');
//     return `${day}/${month}/${year}`;
// }

//   const columns = [
//     { Header: "Emp. Code", accessor: "empcode"},
//     { Header: "Emp. Name", accessor: "empname"},
//     { Header: "Location", accessor: "branch"},
//     { Header: "Emp. Designation", accessor: "employeedesignation"},

//     { Header: "Department", accessor: "division"},
//     { Header: "DOB", accessor: "dob"},
//     { Header: "DOJ", accessor: "currentjoindate"},
//     { Header: "DOM", accessor: "dom"},
//     { Header: "Mobile No.", accessor: "mobileno", align: "center" },

//     // {
//     //   Header: "Actions",
//     //   accessor: "actions",
//     //   Cell: ({ row }) => (
//     //     <Link href={`/autovyn/payroll/interview`}>
//     //     <Button className="h-7 w-28" variant={"save"} onClick={() => handleButtonClick(row.original)}>
//     //      Registration
//     //     </Button>
//     //     </Link>
//     //   ),
//     //   align: "center",
//     // },
//   ];

//   function showSideAlert(message: any, type: any) {
//     const Toast = Swal.mixin({
//       toast: true,
//       position: "top-end",
//       showConfirmButton: false,
//       timer: 3000,
//       timerProgressBar: true,
//       customClass: {
//         container: "side-alert-container",
//         popup: `side-alert-${type}`,
//         title: "side-alert-title",
//         icon: "side-alert-icon",
//       },
//     });

//     Toast.fire({
//       icon: type,
//       title: message,
//     });
//   }

//   function getCurrentDate(monthsBack = 0) {
//     const today = new Date();
//     today.setMonth(today.getMonth() - monthsBack);
//     const year = today.getFullYear();
//     let month = today.getMonth() + 1;
//     let day = today.getDate();
//     if (month < 10) {
//       month = "0" + month;
//     }
//     if (day < 10) {
//       day = "0" + day;
//     }
//     return `${year}-${month}-${day}`;
//   }

//   const todayOneMonthBackDate = getCurrentDate(1);
//   const [currentDate, setCurrentDate] = useState(getCurrentDate());
//   const [Empcode, setEmpcode] = useState();

//   const [dates, setDates] = useState({
//     DATE_FROM: currentDate,
//     DATE_TO: currentDate,
//     occasion:'1'
//   });

//   useEffect(() => {
//     fatchemployee();
//   }, []);

//   const fatchemployee = async () => {
//     setIsLoading(true);
//     setsellectedrowdata([])
//     try {
//       const response = await axios.post(
//         `${process.env.NEXT_PUBLIC_URL}/pot_cust/getsendwishemp`,
//         {
//             // datefrom:dates?.DATE_FROM,
//             date:dates?.DATE_TO,
//             occasion:dates?.occasion
//         },
//         {
//           headers: {
//             compcode: user?.Comp_Code,name:user?.name,
//           },
//         }
//       );
//       console.log(response.data, "response");
//       setTabledata(response.data.Result);
//     } catch (error) {
//       console.error("Error:", error);
//     }
//     finally {
//       setIsLoading(false);
//     }
//   };

//   const handleInput = (name: any, value: any) => {
//     setDates((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleRowClick = (rowId, rowData) => {
//     console.log("Row Data:", rowData);
//     setEmpcode(rowData?.empcode)
//   };

//   const handleDoubleClick = (rowId, rowData) => {
//     console.log("Row Data:", rowData);
//   };

//   const sendwhatsapp = async () => {
//     const a=selectedrowdata.map(item => item?.id).join(', ');
//     console.log(a,"seelecer")
//     try {
//       if (!selectedrowdata?.length) {
//         showSideAlert("Please select the candidate to send Message", "warning");
//         return;
//       }
//       const response = await axios.post(
//         `${process.env.NEXT_PUBLIC_URL}/pot_cust/sendwishonwhatsapp`,
//         {
//           empcodes: selectedrowdata.map(item => item?.id).join(', '),
//           date:dates?.DATE_TO,
//           occasion:dates?.occasion
//         },
//         {
//           headers: {
//             compcode: user?.Comp_Code,name:user?.name,
//           },
//         }
//       );
//       console.log(response, "response")
//       Swal.fire({
//         icon: 'success',
//         title: 'Success',
//         text: 'Message sent successfully',
//       });
//       setsellectedrowdata([]);
//     } catch (error) {
//       console.log("Response Data:", error.response.data);
//     }
//   };

//   return (
//     <div>
//       <div className="w-full mt-0 p-0 shadow-signUp rounded-md dark:bg-primary dark:bg-opacity-10">
//         <div className="rounded-t bg-white mb-1 px-4 py-1 w-full dark:bg-primary dark:bg-opacity-10">
//           <div className="flex flex-col sm:flex-row items-center justify-between">
//             <h1 className="block uppercase text-xs sm:text-sm md:text-lg lg:text-xl font-bold mb-2 sm:mb-0">
//               wellwish
//             </h1>
//             <div className="mt-2 sm:mt-0">
//               <AButton color="primary" text="check" type="submit" onClick={()=>{console.log(dates,"formdata")}} />

//             </div>
//           </div>
//         </div>

//         <div className="flex flex-col gap-2 p-2 sm:flex-row sm:flex-wrap  ">
//         {/* <div className="flex-1 min-w-[200px] max-w-72">
//         <Ainput
//               title="DATE FROM"
//               type="date"
//               name="DATE_FROM"
//               value={dates?.DATE_FROM}
//               handleInputChange={handleInput}
//             />
//           </div> */}
//           <div className="flex-1 min-w-[200px] max-w-72">
//           <Ainput
//               title="DATE"
//               type="date"
//               name="DATE_TO"
//               value={dates?.DATE_TO}
//               handleInputChange={handleInput}
//             />
//           </div>
//           <div className="flex-1 min-w-[200px] max-w-72 ">
//         <Eselect
//         title={'Select Occasion'}
//         name="occasion"
//          h={"9"}
//          initialValue={dates?.occasion}
//         option={dropdowndata}
//         handleInputChange={handleInput}/>
//           </div>
//           <div className="flex-1 min-w-[200px] max-w-72">
//               <Button variant="save" className="mt-6" onClick={fatchemployee} >show</Button>
//           </div>
//         </div>

//       </div>
//       <div className="p-2 shadow-signUp rounded-md mt-2 dark:bg-primary dark:bg-opacity-10">   <div className="col-span-12">
//         <div className="p-1">
//           <DataTable
//             selectValue="empcode"
//             onRowClick={handleRowClick}
//             onRowDoubleClick={handleDoubleClick}
//             setSelectedRows={setsellectedrowdata}
//             selectedRows={selectedrowdata}
//             columns={columns}
//             data={tabledata}
//             onlyOnecheck={false}
//             ischeckbox={true}
//             height={"350px"}
//           />
//         </div>
//       </div >
//         <div className="flex pb-2">
//           <div className="mt-2">
//             <AButton color="save" text="send msg" onClick={sendwhatsapp} type="submit"  />
//           </div>
//         </div>
//       </div>
//       <HashloaderComponent isLoading={isLoading} />
//     </div>

//   );
// }

// export default Page;
