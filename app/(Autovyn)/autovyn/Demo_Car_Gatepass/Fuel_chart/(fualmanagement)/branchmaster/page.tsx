"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import DataTable from "@/components/Templates/reactTable";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import ATextArea from "@/components/atoms/textArea";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { Car } from "lucide-react";
import { useEffect, useState } from "react";
import { MdAccountCircle } from "react-icons/md";
import Swal from "sweetalert2";

const columns = [
  { Header: "Departure Branch", accessor: "DEPARTURE_BRANCH", width: "w-20" },
  {
    Header: "Destination Branch",
    accessor: "DESTINATION_BRANCH",
    width: "w-40",
  },
  { Header: "Total Distance", accessor: "DISTANCE", width: "w-72" },
  { Header: "Fuel Quantity", accessor: "FuelQty", width: "w-72" },
];

const Branchmaster = () => {
  const [tabledata, setTabledata] = useState([]);
  const [branch, setBranch] = useState([]);
  const [showadd, setShowadd] = useState(false);
  const [showupdate, setShowUpdate] = useState(true);
  const [formdata, setFormdata] = useState({
    DEPARTURE_BRANCH: "",
    DESTINATION_BRANCH: "",
    DISTANCE: "",
    FuelQty: "",
    DEPARTURE_ADDRESS: "",
    DESTINATION_ADDRESS: "",
    UTD: "",
  });
  const [count, setCount] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const user = useCurrentUser();
  const findLabelForValue = (valueToFind, array) => {
    const foundItem = array.find((item) => item.value == valueToFind);
    return foundItem ? foundItem.label : null;
  };

  const handlechange = (name, value) => {
    if (name === "DEPARTURE_BRANCH" || name === "DESTINATION_BRANCH") {
      const label = findLabelForValue(value, branch);
      setFormdata((prevData) => ({
        ...prevData,
        [`${name}_label`]: label,
        [name]: value,
      }));
    } else {
      setFormdata((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
    if (name === "DEPARTURE_BRANCH" || name === "DESTINATION_BRANCH") {
      setCount((prevCount) => prevCount + 1);
    }
  };

  useEffect(() => {
    onchange();
  }, [count]);

  const onchange = () => {
    const DEPARTURE_BRANCH_LABEL = findLabelForValue(
      formdata.DEPARTURE_BRANCH,
      branch
    );
    const DESTINATION_BRANCH_LABEL = findLabelForValue(
      formdata.DESTINATION_BRANCH,
      branch
    );
    const newData = {
      DEPARTURE_BRANCH: DEPARTURE_BRANCH_LABEL,
      DESTINATION_BRANCH: DESTINATION_BRANCH_LABEL,
      DISTANCE: formdata.DISTANCE,
      FuelQty: formdata.FuelQty,
      DEPARTURE_ADDRESS: formdata.DEPARTURE_ADDRESS,
      DESTINATION_ADDRESS: formdata.DESTINATION_ADDRESS,
    };
    const isDuplicate = tabledata.find(
      (item) =>
        item.DEPARTURE_BRANCH === newData.DEPARTURE_BRANCH &&
        item.DESTINATION_BRANCH === newData.DESTINATION_BRANCH
    );
    console.log(isDuplicate, "isDuplicate");
    if (isDuplicate) {
      setFormdata({
        DEPARTURE_BRANCH: formdata.DEPARTURE_BRANCH,
        DESTINATION_BRANCH: formdata.DESTINATION_BRANCH,
        DISTANCE: isDuplicate?.DISTANCE,
        FuelQty: isDuplicate?.FuelQty,
        DEPARTURE_ADDRESS: formdata?.DEPARTURE_ADDRESS,
        DESTINATION_ADDRESS: formdata?.DESTINATION_ADDRESS,
        UTD: isDuplicate?.UTD,
      });
      setShowadd(true);
      setShowUpdate(false);
    } else {
      setFormdata((prevData) => ({
        ...prevData,
        DISTANCE: null,
      }));
      setShowadd(false);
      setShowUpdate(true);
    }
  };

  useEffect(() => {
    fatchtabledata();
    FatchBranch();
  }, []);

  const FatchBranch = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/Masters`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      let branchData = result.data.branch;

      const newOption = {
        label: "OTHER",
        value: 999,
      };
      branchData.push(newOption);
      setBranch(branchData);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const fatchtabledata = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/branchDistance`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setTabledata(result.data.branches);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    departureaddress();
  }, [formdata.DEPARTURE_BRANCH]);

  const departureaddress = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/branchAddr`,
        {
          branch: formdata.DEPARTURE_BRANCH,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setFormdata((prevData) => ({
        ...prevData,
        DEPARTURE_ADDRESS: result.data.branchAdd?.ADDRESS,
      }));
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    destinationaddress();
  }, [formdata.DESTINATION_BRANCH]);

  const destinationaddress = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/branchAddr`,
        {
          branch: formdata.DESTINATION_BRANCH,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setFormdata((prevData) => ({
        ...prevData,
        DESTINATION_ADDRESS: result.data.branchAdd?.ADDRESS,
      }));
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const adddata = async () => {

    if(!formdata.DEPARTURE_BRANCH){
      Swal.fire({
        icon: "info",
        title: "Please fill Departure Branch",
      });
      return
    }
    if(!formdata.DESTINATION_BRANCH){
      Swal.fire({
        icon: "info",
        title: "Please fill Destination Branch",
      });
      return
    }
    try {
      setIsLoading(true)
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/branchDistanceSave`,
        {
          multi_loc: user?.branch,
          DEPARTURE_BRANCH: formdata.DEPARTURE_BRANCH,
          DESTINATION_BRANCH: formdata.DESTINATION_BRANCH,
          DISTANCE: formdata.DISTANCE,
          FuelQty: formdata.FuelQty,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setIsLoading(false)

      Swal.fire({
        icon: "success",
        title: "Data add Successfully",
      });
      fatchtabledata();
      setFormdata({
        DEPARTURE_BRANCH: "",
        DESTINATION_BRANCH: "",
        DISTANCE: "",
        FuelQty: "",
        DEPARTURE_ADDRESS: "",
        DESTINATION_ADDRESS: "",
        UTD: "",
      });
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const updatedata = async () => {
    try {
      setIsLoading(true)

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/branchDistanceUpdate`,
        {
          UTD: formdata.UTD,
          DEPARTURE_BRANCH: formdata.DEPARTURE_BRANCH,
          DESTINATION_BRANCH: formdata.DESTINATION_BRANCH,
          DISTANCE: formdata.DISTANCE,
          FuelQty: formdata.FuelQty,
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setIsLoading(false)

      Swal.fire({
        icon: "success",
        title: "Data Update Successfully",
      });
      fatchtabledata();
      setFormdata({
        DEPARTURE_BRANCH: "",
        DESTINATION_BRANCH: "",
        DISTANCE: "",
        FuelQty: "",
        DEPARTURE_ADDRESS: "",
        DESTINATION_ADDRESS: "",
        UTD: "",
      });
      setShowUpdate(true);
      setShowadd(false);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const handleBack = () => {
    history.back();
  };
  return (
    <div className="">
      <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
    <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
      <Car size={28} /> {/* Example icon for Branch */}
      Branch Master
    </div>
    <div className="flex">
      <Button className="ml-1" variant="print" onClick={handleBack}>
        Back
      </Button>
    </div>
  </div>
</div>

      <div className="grid grid-cols-12 gap-2 pl-2 pr-2 pb-2 shadow-signUp dark:bg-primary dark:bg-opacity-10">
        <div className="col-span-12 md:col-span-6 lg:col-span-3">
          <SelectSearch
            title={"Departure Branch"}
            redlabel={"*"}
            options={branch}
            selectedValue={formdata.DEPARTURE_BRANCH}
            name={"DEPARTURE_BRANCH"}
            handleInputChange={handlechange}
          />
        </div>

        <div className="col-span-12 md:col-span-6 lg:col-span-3">
          <ATextArea
            rows="3"
            name="DEPARTURE_ADDRESS"
            value={formdata.DEPARTURE_ADDRESS}
            handleInputChange={handlechange}
          />
        </div>

        <div className="col-span-12 md:col-span-6 lg:col-span-3">
          <SelectSearch
            title={"Destination Branch "}
            redlabel={"*"}
            options={branch}
            selectedValue={formdata.DESTINATION_BRANCH}
            name={"DESTINATION_BRANCH"}
            handleInputChange={handlechange}
          />
        </div>

        <div className="col-span-12 md:col-span-6 lg:col-span-3">
          <ATextArea
            rows="3"
            name="DESTINATION_ADDRESS"
            value={formdata.DESTINATION_ADDRESS}
            handleInputChange={handlechange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-3">
          <Ainput
            title={"Distance (KM)"}
            name="DISTANCE"
            value={formdata.DISTANCE}
            handleInputChange={handlechange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-3">
          <Ainput
            title={"Fuel Required For Transfer"}
            name="FuelQty"
            value={formdata.FuelQty}
            handleInputChange={handlechange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-3 mt-6">
          <Button variant={"save"} disabled={showadd} onClick={adddata}>
            + Add
          </Button>
          <Button
            variant={"update"}
            className="ml-1"
            disabled={showupdate}
            onClick={updatedata}
          >
            Update
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-2 dark:bg-primary dark:bg-opacity-10   shadow-signUp mt-3">
        <div className="col-span-12  pb-4 mb-4">
          <DataTable
            columns={columns}
            data={tabledata}
            onRowDoubleClick={(row) => {
              console.log(row);
            }}
            filterPosition="FilterData"
            numericFilterColumns={[]}
          />
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />

    </div>
  );
};
export default Branchmaster;
