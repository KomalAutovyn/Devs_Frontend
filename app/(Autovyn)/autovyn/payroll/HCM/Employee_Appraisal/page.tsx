"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import TableComponent from "@/components/atoms/DynamicTable";
import Einput from "@/components/atoms/Einput";
import EmployeeInfoCard from "@/components/atoms/EmployeeInfoCard";
import Eselect from "@/components/atoms/Eselect";
import { Card } from "@/components/ui/card";
import axios from "axios";
import { useEffect, useState } from "react";
import { GrView } from "react-icons/gr";
import { IoStar, IoStarOutline } from "react-icons/io5";
import Rating from "@mui/material/Rating";
import { StarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Swal from "sweetalert2";
import SelectSearch from "@/components/atoms/Select";
import { useSearchParams } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { FaUsers } from "react-icons/fa";

export default function PersonalDetails() {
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

  const searchParams = useSearchParams();
  const UTD = searchParams.get("UTD");
  const Empcode = searchParams.get("Empcode");
  const user = useCurrentUser();
  const [empcode, setEmpcode] = useState([]);
  const [ApprCycle, setApprCycle] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    Emp_Name: "",
    Region: "",
    Location: "",
    Designation: "",
    DIVISION: "",
    Department: "",
    Gender: "",
    JoiningDate: "",
    Attn_age_per: "",
    TotalAbsentDays: "",
    TotalPresentDays: "",
    Last_Year_Rating: "",
    DOB: "",
    Apraisal_Cycle: "",
    LastPromotionDate: "",
    Attendance: "",
    Reporting_1: "",
    Reporting_2: "",
    Reporting_3: "",
    DOC_PATH: "",
    UTD: null,
  });

  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const todayOneMonthBackDate = getCurrentDate(1);
  const [dates, setDates] = useState({
    ApraisalDateFrom: todayOneMonthBackDate,
    ApraisalDateTo: currentDate,
    Empcode: "",
    Created_By: user?.name,
  });

  const [tableData, setTableData] = useState([]);
  const [tableData1, setTableData1] = useState([]);
  const [tableData2, setTableData2] = useState([]);

  const columnsHeader = ["Training Name", "Date"];
  const columnsApiData = ["Training_Name", "Training_Date"];
  const constraints = {
    Training_Name: { type: "TEXT", required: true, max: 50 },
    Training_Date: { type: "DATE", required: true, max: 50 },
  };

  const columnsHeader1 = ["Award Name", "Date"];
  const columnsApiData1 = ["Award_Name", "Award_Date"];
  const constraints1 = {
    Award_Name: { type: "TEXT", required: true, max: 50 },
    Award_Date: { type: "DATE", required: true, max: 50 },
  };

  const columnsHeader2 = ["Counselling Description", "Date"];
  const columnsApiData2 = ["Counselling_Desc", "Counselling_Date"];
  const constraints2 = {
    Counselling_Desc: { type: "TEXT", required: true, max: 50 },
    Counselling_Date: { type: "DATE", required: true, max: 50 },
  };

  useEffect(() => {
    AppraisalCycle();
    ShowData();
    EmployeeAll();
  }, []);

  const [ratings, setRatings] = useState([]);

  const ShowData = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/EmpPerformanceReview/EmpRatingView`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(result, "EmpRatingView");
      if (result.data?.data) {
        const apiData = result.data.data.map((item) => ({
          label: item.label,
          code: item.value,
        }));
        setRatings(apiData);
      }
    } catch (error) {
      console.error("Error fetching rating data:", error);
    }
  };

  const AppraisalCycle = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/EmpPerformanceReview/AppraisalCycle`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(result.data?.data, "Aaaaaa");
      setApprCycle(result.data?.data);
    } catch (error) {
      console.error("Error fetching rating data:", error);
    }
  };

  const EmployeeAll = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/all`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(response, "employee/all");
      setEmpcode(response.data?.data);
    } catch (error) {
      console.log("Response Data:", error.response);
    }
  };

  const EmployeeData = async () => {
    if (!dates?.Empcode) {
      showSideAlert("Please Select Employee Code", "warning");
      return;
    }
    if (!dates?.ApraisalDateFrom || !dates?.ApraisalDateTo) {
      showSideAlert("Please select both 'Date From' and 'Date To'", "warning");
      return;
    }

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/EmpPerformanceReview/EmpPerformanceMaster`,
        {
          empcode: dates?.Empcode,
          ApraisalDateFrom: dates?.ApraisalDateFrom,
          ApraisalDateTo: dates?.ApraisalDateTo,
        },

        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      // console.log(response, "EmpPerformanceMaster");
      setFormData(response.data.Result);
      showSideAlert("Data fetched successfully", "success");
    } catch (error) {
      console.log("Response Data:", error.response);
    }
  };

  const SaveData = async () => {
    console.log(tableData, tableData1, tableData2, "formdata");

    if (!dates?.Empcode) {
      showSideAlert("Please Select Employee Code", "warning");
      return;
    }

    const isValid = tableData.every((item) => {
      return item?.Training_Date && item?.Training_Name;
    });

    if (!isValid) {
      showSideAlert(
        "Table contains incomplete or empty values. Please complete all fields.",
        "warning"
      );
      return;
    }

    const isValid1 = tableData1.every((item) => {
      return item?.Award_Name && item?.Award_Date;
    });

    if (!isValid1) {
      showSideAlert(
        "Table contains incomplete or empty values. Please complete all fields.",
        "warning"
      );
      return;
    }

    const isValid2 = tableData2.every((item) => {
      return item?.Counselling_Desc && item?.Counselling_Date;
    });

    if (!isValid2) {
      showSideAlert(
        "Table contains incomplete or empty values. Please complete all fields.",
        "warning"
      );
      return;
    }

    const updatedFormData = {
      ...formData,
      ...dates,
      TrainingDetails:
        tableData.length > 0
          ? tableData.map((item) => ({
              ...item,
              Tran_Type: 1,
            }))
          : [],
      AwardDetails:
        tableData1.length > 0
          ? tableData1.map((item) => ({
              ...item,
              Tran_Type: 2, // Hardcoded value for Award table
            }))
          : [],
      CounsellingDetails:
        tableData2.length > 0
          ? tableData2.map((item) => ({
              ...item,
              Tran_Type: 3, // Hardcoded value for Counselling table
            }))
          : [],
      RatingDetails: ratings
        .filter((item) => item.value)
        .map((item) => ({
          Review_Rating: item.value,
          Review_Code: item.code,
          Tran_Type: 4,
        })),
    };
    console.log(updatedFormData, "updatedFormData");
    setIsLoading(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/EmpPerformanceReview/AddData`,
        {
          updatedFormData,
        },

        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response, "AddData");
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Data saved successfully.",
      });

      setFormData({});
      setDates({
        ApraisalDateFrom: todayOneMonthBackDate,
        ApraisalDateTo: currentDate,
        Empcode: "",
        Created_By: user?.name,
      });

      setRatings([]);
      setTableData([]);
      setTableData1([]);
      setTableData2([]);
    } catch (error) {
      console.log("Response Data:", error.response);
    } finally {
      setIsLoading(false);
    }
    console.log(
      updatedFormData,
      ratings,
      "AllFormData with tranType and Ratings"
    );
  };

  useEffect(() => {
    const findData = async () => {
      setIsLoading(true);
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/EmpPerformanceReview/setData`,
          {
            UTD: UTD,
            Empcode: Empcode,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        console.log(result, "rrrrrrr");

        setFormData((prev) => ({
          ...prev,
          ...result.data?.MstData, // Spread the original data
          Region: result.data?.MstData.RegionNew, // Override specific fields
          Location: result.data?.MstData.LocationNew,
          Department: result.data?.MstData.DepartmentNew,
          Reporting_1: result.data?.MstData.Reporting_1New,
          Reporting_2: result.data?.MstData.Reporting_2New,
          Reporting_3: result.data?.MstData.Reporting_3New,
        }));

        setDates((prev) => ({
          ...prev,
          ...result.data?.MstData,
          ApraisalDateFrom: result.data?.MstData.ApraisalDateFrom.split("T")[0],
          ApraisalDateTo: result.data?.MstData.ApraisalDateTo.split("T")[0],
        }));

        const formattedReviewDetails = (result.data?.ReviewDetails || []).map(
          (item) => ({
            label: item.Review_Name, // Map Review_Name to label
            Review_Code: item.Review_Code,
            Review_Rating: parseFloat(item.Review_Rating),
            value: parseFloat(item.Review_Rating), // Maintain numeric value
          })
        );

        setRatings(formattedReviewDetails);

        const formattedTrainingDetails = (
          result.data?.TrainingDetails || []
        ).map((item) => ({
          ...item,
          Training_Date: item?.Training_Date
            ? item?.Training_Date.split("T")[0]
            : "",
        }));

        const formattedAwardDetails = (result.data?.AwardDetails || []).map(
          (item) => ({
            ...item,
            Award_Date: item?.Award_Date ? item?.Award_Date.split("T")[0] : "",
          })
        );

        const formattedCounsellingDetails = (
          result.data?.CounsellingDetails || []
        ).map((item) => ({
          ...item,
          Counselling_Date: item?.Counselling_Date
            ? item.Counselling_Date.split("T")[0]
            : "",
        }));
        setTableData(formattedTrainingDetails);
        setTableData1(formattedAwardDetails);
        setTableData2(formattedCounsellingDetails);

        showSideAlert("Data fetched successfully", "success");
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    if (UTD) {
      findData();
    }
  }, [UTD]);

  const DataUpdate = async () => {
    const isValid = tableData.every((item) => {
      return item?.Training_Date && item?.Training_Name;
    });

    if (!isValid) {
      showSideAlert(
        "Table contains incomplete or empty values. Please complete all fields.",
        "warning"
      );
      return;
    }

    const isValid1 = tableData1.every((item) => {
      return item?.Award_Name && item?.Award_Date;
    });

    if (!isValid1) {
      showSideAlert(
        "Table contains incomplete or empty values. Please complete all fields.",
        "warning"
      );
      return;
    }

    const isValid2 = tableData2.every((item) => {
      return item?.Counselling_Desc && item?.Counselling_Date;
    });

    if (!isValid2) {
      showSideAlert(
        "Table contains incomplete or empty values. Please complete all fields.",
        "warning"
      );
      return;
    }

    try {
      // Preparing the updatedFormData to be sent in the request
      const updatedFormData = {
        Emp_Name: formData.Emp_Name,
        Region: formData.Region,
        Location: formData.Location,
        Department: formData.Department,
        Designation: formData.Designation,
        Gender: formData.Gender,
        JoiningDate: formData.JoiningDate,
        LastPromotionDate: formData.LastPromotionDate,
        DOB: formData.DOB,
        Reporting_1: formData.Reporting_1,
        Reporting_2: formData.Reporting_2,
        Reporting_3: formData.Reporting_3,
        DOC_PATH: formData.DOC_PATH,
        TotalPresentDays: formData.TotalPresentDays,
        TotalAbsentDays: formData.TotalAbsentDays,
        Attn_age_per: formData.Attn_age_per,
        Last_Year_Rating: formData.Last_Year_Rating,
        Apraisal_Cycle: formData.Apraisal_Cycle,
        Empcode: dates.Empcode,
        TrainingDetails: tableData.map((item) => ({
          Training_Name: item.Training_Name,
          Training_Date: item.Training_Date,
          Tran_Type: 1,
        })),
        AwardDetails: tableData1.map((item) => ({
          Award_Name: item.Award_Name,
          Award_Date: item.Award_Date,
          Tran_Type: 2,
        })),
        CounsellingDetails: tableData2.map((item) => ({
          Counselling_Desc: item.Counselling_Desc,
          Counselling_Date: item.Counselling_Date,
          Tran_Type: 3,
        })),
        RatingDetails: ratings.map((item) => ({
          Review_Rating: item.Review_Rating,
          Review_Code: item.Review_Code,
          Tran_Type: 4,
        })),
      };
      console.log(updatedFormData, "updatedFormData");

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/EmpPerformanceReview/UpdateData`,
        {
          updatedFormData,
          UTD: UTD,
          Created_By: user?.name,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      Swal.fire({
        icon: "success",
        title: "Success",
        text: "Data Updated successfully.",
      });

      setFormData({});
      setDates({
        ApraisalDateFrom: todayOneMonthBackDate,
        ApraisalDateTo: currentDate,
        Empcode: "",
        Created_By: user?.name,
      });

      setRatings([]);
      setTableData([]);
      setTableData1([]);
      setTableData2([]);
    } catch (error) {
      console.error("Error updating data:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "An error occurred while updating the data.",
      });
    }
  };

  const handleInputChange = (name: any, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handelDateChang = (name: any, value: any) => {
    setDates((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRatingChange = (index, value) => {
    const updatedRatings = [...ratings];
    updatedRatings[index] = {
      ...updatedRatings[index],
      value: Number(value), // Update only the rating value
      Review_Code: updatedRatings[index].Review_Code, // Preserve the name
    };
    setRatings(updatedRatings);
  };

  const calculateOverallRating = (ratings) => {
    const total = ratings.reduce((sum, rating) => sum + (rating.value || 0), 0);
    const count = ratings.filter((rating) => rating.value !== undefined).length;

    return count > 0 ? (total / count).toFixed(1) : null;
  };

  const labels = {
    0.5: "Poor",
    1: "Bad",
    1.5: "Fair",
    2: "Okay",
    2.5: "Average",
    3: "Good",
    3.5: "Very Good",
    4: "Excellent",
    4.5: "Outstanding",
    5: "Perfect",
  };

  useEffect(() => {
    const calculateAttendancePercentage = () => {
      if (
        !formData?.TotalPresentDays ||
        !dates?.ApraisalDateFrom ||
        !dates?.ApraisalDateTo
      )
        return;

      const startDate = new Date(dates.ApraisalDateFrom);
      const endDate = new Date(dates.ApraisalDateTo);

      // Calculate the total number of days between the two dates
      const timeDiff = endDate - startDate;
      const totalDays = timeDiff / (1000 * 3600 * 24); // Convert milliseconds to days

      if (totalDays > 0) {
        // Calculate attendance percentage based on Total Present Days
        const attendancePercentage = (
          (formData.TotalPresentDays / totalDays) *
          100
        ).toFixed(2);
        setFormData((prev) => ({
          ...prev,
          Attn_age_per: attendancePercentage, // Set the attendance percentage
        }));
      }
    };

    calculateAttendancePercentage();
  }, [formData.TotalPresentDays, dates.ApraisalDateFrom, dates.ApraisalDateTo]);

  const Refresh = () => {
    window.location.reload();
  };

  return (
    <div>
      <div className="grid grid-cols-12">
        <div className="col-span-12 dark:bg-primary/10">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1">
            <h1 className="flex items-center font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
                <FaUsers
                  size={34}
                  className=" mr-2 text-gray-700 dark:text-gray-300"
                />
                Employee Appraisal Form
              </h1>

              <div className="flex gap-x-3">
                {!formData.UTD && (
                  <Button variant={"save"} onClick={SaveData}>
                    Save
                  </Button>
                )}
                {formData.UTD && (
                  <Button variant={"update"} onClick={DataUpdate}>
                    Update
                  </Button>
                )}

                <Button variant={"outline"} onClick={Refresh}>
                  Refresh
                </Button>
                <Button
                  className="mr-1"
                  variant={"print"}
                  onClick={() => {
                    history.back();
                  }}
                >
                  back
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12  gap-2 mt-1">
            <div className="col-span-12 lg:col-span-10 md:col-span-12 sm:col-span-12 ">
              <Card className="bg-white rounded shadow">
                <div className="grid grid-cols-12  p-2 gap-x-3 ">
                  <div className="col-span-12 md:col-span-5 ">
                    <Eselect
                      title="Employee Code"
                      name="Empcode"
                      handleInputChange={handelDateChang}
                      option={empcode}
                      initialValue={dates?.Empcode}
                      className="border border-black"
                    />
                  </div>
                  <div className="col-span-12 md:col-span-3">
                    <Einput
                      type="Date"
                      name="ApraisalDateFrom"
                      title="Date Form"
                      value={dates?.ApraisalDateFrom}
                      handleInputChange={handelDateChang}
                      className="border border-black"
                    />
                  </div>

                  <div className="col-span-12 md:col-span-3">
                    <Einput
                      type="Date"
                      name="ApraisalDateTo"
                      title="Date To"
                      value={dates?.ApraisalDateTo}
                      handleInputChange={handelDateChang}
                      className="border border-black"
                    />
                  </div>

                  <div className="col-span-12 md:col-span-1 mt-5">
                    <Button variant={"save"} onClick={EmployeeData}>
                      Show{" "}
                    </Button>
                  </div>

                  <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                    <span className="w-1/3 text-left">Employee Name</span>
                    <span className="w-1/12 text-center">:</span>
                    <span className="w-2/3 text-left">
                      {formData?.Emp_Name}
                    </span>
                  </div>

                  <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                    <span className="w-1/3 text-left">Region</span>
                    <span className="w-1/12 text-center">:</span>
                    <span className="w-2/3 text-left">{formData?.Region}</span>
                  </div>

                  <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                    <span className="w-1/3 text-left">Location</span>
                    <span className="w-1/12 text-center">:</span>
                    <span className="w-2/3 text-left">
                      {formData?.Location}
                    </span>
                  </div>

                  <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                    <span className="w-1/3 text-left">Department</span>
                    <span className="w-1/12 text-center">:</span>
                    <span className="w-2/3 text-left">
                      {formData?.Department}
                    </span>
                  </div>

                  <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                    <span className="w-1/3 text-left">Designation</span>
                    <span className="w-1/12 text-center">:</span>
                    <span className="w-2/3 text-left">
                      {formData?.Designation}
                    </span>
                  </div>

                  <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                    <span className="w-1/3 text-left">Gender</span>
                    <span className="w-1/12 text-center">:</span>
                    <span className="w-2/3 text-left">{formData?.Gender}</span>
                  </div>

                  <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                    <span className="w-1/3 text-left">Date Of Joining</span>
                    <span className="w-1/12 text-center">:</span>
                    <span className="w-2/3 text-left">
                      {formData?.JoiningDate?.split("T")[0]
                        .split("-")
                        .reverse()
                        .join("-")}
                    </span>
                  </div>

                  <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                    <span className="w-1/3 text-left">Date Of Birth</span>
                    <span className="w-1/12 text-center">:</span>
                    <span className="w-2/3 text-left">
                      {formData?.DOB?.split("T")[0]
                        .split("-")
                        .reverse()
                        .join("-")}
                    </span>
                  </div>

                  <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                    <span className="w-1/3 text-left">Reporting1</span>
                    <span className="w-1/12 text-center">:</span>
                    <span className="w-2/3 text-left">
                      {formData?.Reporting_1}
                    </span>
                  </div>

                  <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                    <span className="w-1/3 text-left">HOD</span>
                    <span className="w-1/12 text-center">:</span>
                    <span className="w-2/3 text-left">
                      {formData?.Reporting_2}
                    </span>
                  </div>

                  <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                    <span className="w-1/3 text-left">HR Manager</span>
                    <span className="w-1/12 text-center">:</span>
                    <span className="w-2/3 text-left">
                      {formData?.Reporting_3}
                    </span>
                  </div>
                </div>
              </Card>
            </div>

            <div className="col-span-12 lg:col-span-2 md:col-span-12 sm:col-span-12">
              <Card className="bg-white rounded shadow">
                <label className="flex h-[215px] items-center justify-center bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg">
                  {formData?.DOC_PATH ? (
                    <Image
                      width={80}
                      height={80}
                      src={formData?.DOC_PATH}
                      alt="Uploaded"
                      className="w-full h-full object-fill rounded"
                    />
                  ) : (
                    <span className="text-gray-500 dark:text-gray-400 flex flex-col items-center">
                      <GrView size={50} className="text-yellow" />
                      <span className="text-sm mt-2">No Image Available</span>
                    </span>
                  )}
                </label>
              </Card>
            </div>
          </div>

          <div className="grid grid-cols-12  gap-x-3">
            <div className="col-span-12 lg:col-span-2 md:col-span-6 sm:col-span-12">
              <Einput
                type="date"
                name="LastPromotionDate"
                title="Last Promotion Date"
                value={
                  formData?.LastPromotionDate
                    ? formData.LastPromotionDate.split("T")[0] // Ensures the format stays "yyyy-MM-dd"
                    : ""
                }
                handleInputChange={handleInputChange}
              />
            </div>

            <div className="col-span-12 lg:col-span-2 md:col-span-6 sm:col-span-12">
              <Einput
                type="text"
                name="TotalAbsentDays"
                title="Total Absent Days"
                value={formData.TotalAbsentDays}
                handleInputChange={handleInputChange}
              />
            </div>

            <div className="col-span-12 lg:col-span-2 md:col-span-6 sm:col-span-12">
              <Einput
                type="text"
                name="TotalPresentDays"
                title="Total Present Days"
                value={formData?.TotalPresentDays}
                handleInputChange={handleInputChange}
              />
            </div>

            <div className="col-span-12 lg:col-span-2 md:col-span-6 sm:col-span-12">
              <Einput
                type="number"
                name="Attn_age_per"
                title="Attendance % Age"
                value={formData?.Attn_age_per}
                handleInputChange={handleInputChange}
              />
            </div>

            <div className="col-span-12 lg:col-span-2 md:col-span-6 sm:col-span-12">
              <Einput
                type="text"
                name="Last_Year_Rating"
                title="Last Year Rating"
                value={formData.Last_Year_Rating}
                handleInputChange={handleInputChange}
              />
            </div>

            <div className="col-span-12 lg:col-span-2 md:col-span-6 sm:col-span-12">
              <SelectSearch
                title={"Appraisal Cycle"}
                handleInputChange={handleInputChange}
                name={"Apraisal_Cycle"}
                options={ApprCycle}
                selectedValue={formData?.Apraisal_Cycle?.toString()}
                className="h-7 -mt-3"
              />
            </div>
          </div>

          <div className="grid grid-cols-12 rounded-b  gap-3  py-2">
            <div className="col-span-12 md:col-span-6 shadow rounded-md p-2 bg-white dark:bg-primary/10">
              <div className="grid grid-cols-12 overflow-x-scroll">
                <div className="col-span-12 ">
                  <p className="uppercase text-sm font-bold">
                    Training Attended During Appraisal Period
                  </p>
                  <TableComponent
                    AddBtn={true}
                    columnsShow={columnsHeader}
                    columns={columnsApiData}
                    tableData={tableData}
                    setTableData={setTableData}
                    constraints={constraints}
                  />
                </div>

                <div className="col-span-12">
                  <p className="uppercase text-sm font-bold">
                    AwArds Received During Appraisal Period
                  </p>
                  <TableComponent
                    AddBtn={true}
                    columnsShow={columnsHeader1}
                    columns={columnsApiData1}
                    tableData={tableData1}
                    setTableData={setTableData1}
                    constraints={constraints1}
                  />
                </div>

                <div className="col-span-12">
                  <p className="uppercase text-sm font-bold">
                    Counselling And Warning Received During Appraisal Period
                  </p>
                  <TableComponent
                    AddBtn={true}
                    columnsShow={columnsHeader2}
                    columns={columnsApiData2}
                    tableData={tableData2}
                    setTableData={setTableData2}
                    constraints={constraints2}
                  />
                </div>
              </div>
            </div>

            <div className="col-span-12 md:col-span-6 shadow rounded-md p-2 bg-white dark:bg-primary/10">
              <div className="grid grid-cols-12">
                <div className="col-span-12">
                  <div className="rounded-t mb-0 px-3">
                    <div className="flex flex-col sm:flex-row items-center justify-between py-1">
                      <h1 className="font-bold text-pretty text-base sm:text-lg md:text-xl lg:text-lg text-center sm:text-left">
                        Employee Assessment And Rating (on scale of 1 to 5)
                      </h1>
                    </div>
                  </div>
                </div>

                <div className="col-span-12">
                  <ul className="space-y-2 h-[330px] overflow-y-scroll py-2">
                    {ratings.map((rating, index) => (
                      <li
                        key={index}
                        className="flex flex-col sm:flex-row justify-between items-center border py-1 px-4 rounded-md shadow-sm gap-4"
                      >
                        {/* Display parameter label */}
                        <span className="font-medium text-sm sm:text-base">
                          {rating.label}
                        </span>

                        <div className="flex flex-col items-center">
                          {/* Rating label (shown only when a rating is selected) */}
                          {rating.value && (
                            <div className="text-sm text-center">
                              {labels[rating.value]}
                            </div>
                          )}

                          {/* Rating stars */}
                          <Rating
                            name={`parameter-rating-${index}`}
                            value={rating.value || 0} // Ensure this is a number (default to 0)
                            precision={0.5} // Allows half-star precision
                            onChange={(event, newValue) =>
                              handleRatingChange(index, newValue)
                            }
                            emptyIcon={
                              <StarIcon
                                style={{ opacity: 0.55 }}
                                fontSize="inherit"
                              />
                            }
                          />
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Overall Rating Section */}
                  <div className="mt-2 p-4 border-t border-gray-300 flex justify-between items-center">
                    <span className="font-medium text-lg">Overall Rating:</span>
                    <div className="flex items-center">
                      <span className="text-sm font-medium">
                        {/* Display average rating (calculated dynamically) */}
                        {calculateOverallRating(ratings) || "No Ratings"}
                      </span>
                      <Rating
                        name="overall-rating"
                        value={calculateOverallRating(ratings)}
                        precision={0.5}
                        readOnly
                        emptyIcon={
                          <StarIcon
                            style={{ opacity: 0.55 }}
                            fontSize="inherit"
                          />
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <HashloaderComponent isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
}
