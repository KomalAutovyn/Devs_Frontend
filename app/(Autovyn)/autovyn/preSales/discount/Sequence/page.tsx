"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import HashloaderComponent from "@/components/Templates/hashloader";
import FselectMulti from "@/components/atoms/Fselectmulti";
import Swal from "sweetalert2";
import Ainput from "@/components/atoms/Input";
import { FaClipboardCheck, FaUsers } from "react-icons/fa";

function Sequence() {
  const user = useCurrentUser();
  const [Models, setModels] = useState([]);
  const [Channel, setChannel] = useState([]);
  const [models, setmodels] = useState([]);
  const [isClicked, setIsClicked] = useState(false);
  const [ModelName, setModelName] = useState([]);

  function getCurrentMonthFirstDate() {
    const today = new Date();
    const year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = 1; // First day of the current month

    // Ensure two-digit formatting for month and day
    if (month < 10) month = "0" + month;
    if (day < 10) day = "0" + day;
    return `${year}-${month}-${day}`;
  }
  function getCurrentMonthLastDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth(); // Current month (0-indexed)

    // Create a date object for the first day of the next month
    const firstDayOfNextMonth = new Date(year, month + 1, 1);

    // Subtract one day to get the last day of the current month
    const lastDate = new Date(firstDayOfNextMonth - 1);

    // Get the day, month, and year
    const lastDay = lastDate.getDate();
    const lastMonth = lastDate.getMonth() + 1; // Months are 0-indexed
    const lastYear = lastDate.getFullYear();

    // Ensure two-digit formatting for month and day
    const formattedMonth = lastMonth < 10 ? "0" + lastMonth : lastMonth;
    const formattedDay = lastDay < 10 ? "0" + lastDay : lastDay;

    return `${lastYear}-${formattedMonth}-${formattedDay}`;
  }
  const firstDayOfCurrentMonth = getCurrentMonthFirstDate();
  const LastDayOfCurrentMonth = getCurrentMonthLastDate();

  const [other, setOther] = useState({
    State: null,
    Valid_From: firstDayOfCurrentMonth,
    Valid_Upto: LastDayOfCurrentMonth,
    Created_by: user?.name,
    ModelCode: [],
    sequence: [], // ✅ should be an array
    form21_etc1: [], // ✅ same here
  });

  const handleInputChange1 = (name, value) => {
    const [key, index] = name.split("-");

    setOther((prev) => {
      const updated = { ...prev };

      if (key === "sequence") {
        const seqArray = [...(prev.sequence || [])];
        seqArray[Number(index)] = value;
        updated.sequence = seqArray;
      } else {
        // For all other fields (if needed)
        updated[name] = value;
      }

      return updated;
    });
  };

  const findMaster = async () => {
    setIsClicked(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/findMasters`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setModels(response.data.Models);
      setChannel(response.data.Channel);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
  };

  useEffect(() => {
    findMaster();
  }, []);

  useEffect(() => {
    const findModel = async () => {
      setIsClicked(true);
      const Channel = other?.Channel?.map((Item) => Item.value);
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/discount/findModelgroup`,
          {
            Channel: Channel,
            Region: 1,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        setModels(response.data.Models);
        setIsClicked(false);
      } catch (err) {
        console.log(err);
        setIsClicked(false);
      }
    };

    if (other?.Channel) {
      findModel();
    }
  }, [other?.Channel, other?.State]);

  useEffect(() => {
    const FindModelName = async () => {
      other.sequence = [];
      if (!other?.Modl_Grp || other.Modl_Grp.length === 0) return;

      // setIsClicked(true);
      const Modl_Grp = other?.Modl_Grp?.map((Item) => Item.value);
      const Channel = other?.Channel?.map((Item) => Item.value);
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/discount/modelName`,
          { Modl_Grp, Channel, username: user?.name },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        console.log(response.data);
        setModelName(response.data);
        // setIsClicked(false);
      } catch (err) {
        console.log(err);
        setIsClicked(false);
      }
    };

    if (other?.Modl_Grp) {
      FindModelName();
    }
  }, [other?.Modl_Grp]);

  const handleSequenceUpdate = async () => {
    const duplicates = [];

    other.sequence.forEach((newSeq, index) => {
      const currentModelCode = ModelName[index]?.Modl_Code;

      // Find if this sequence is already used by a DIFFERENT model
      const conflictModel = ModelName.find(
        (model) =>
          model.Form21_Etc1 === newSeq && model.Modl_Code !== currentModelCode
      );

      if (conflictModel) {
        duplicates.push({
          seq: newSeq,
          conflictingModel: conflictModel.Modl_Code, // This is what you want to show
        });
      }
    });

    if (duplicates.length > 0) {
      Swal.fire({
        icon: "warning",
        title: "Duplicate Sequence Found",
        html: `These sequences are already assigned to other models:<br><br>${duplicates
          .map(
            (d) =>
              `Sequence: <b>${d.seq}</b> is already used by Model Code: <b>${d.conflictingModel}</b>`
          )
          .join("<br>")}`,
      });
      return;
    }

    // If no conflicts, proceed with update
    await updateAllSequences();
  };

  const updateAllSequences = async () => {
    try {
      const updatePayload = ModelName.map((model, index) => ({
        seq_No: other.sequence[index],
        modl_Grp: other.Modl_Grp[0]?.value,
        modl_Code: model.Modl_Code,
        item_code: model.item_code,
      }));

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/discount/updateSeqNO`,
        { updates: updatePayload },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );

      if (response?.data?.success) {
        Swal.fire({
          icon: "success",
          title: "Updated Successfully",
          text: "All sequences updated successfully.",
        }).then(() => window.location.reload());
      } else {
        Swal.fire({
          icon: "error",
          title: "Update Failed",
          text: response?.data?.Message || "Something went wrong.",
        });
      }
    } catch (err) {
      console.log(err);
      Swal.fire({
        icon: "error",
        title: "Update Error",
        text: `${err.response.data.Message}`,
      });
    }
  };

  return (
    <div className="p-1">
      <div className="md:col-span-12 gap-2 rounded-lg shadow-lg">
        <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex gap-x-2 font-semibold text-base lg:text-xl text-pretty capitalize items-center">
              <FaClipboardCheck size={34} title="Payroll" />
              <div>UPDATE SEQUENCE NO.</div>
            </div>
            <div>
              <Button variant={"print"} onClick={() => history.back()}>
                Back
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-2 grid grid-cols-12 gap-2 w-full ">
        <div className="col-span-12  xl:col-span-3  md:gap-2 flex">
          <FselectMulti
            initialValue={other.Channel}
            name={"Channel"}
            option={Channel}
            handleInputChange={handleInputChange1}
            title="Segment"
            errorMsg={!Channel.length ? "No options Found" : ""}
            isMulti={true}
            setFirst={true}
          />
        </div>
        <div className="col-span-12  xl:col-span-3  md:gap-2 flex">
          <FselectMulti
            initialValue={other.Modl_Grp}
            name={"Modl_Grp"}
            option={Models}
            handleInputChange={handleInputChange1}
            title="Model Group"
            errorMsg={!Models.length ? "No options Found" : ""}
            isMulti={true}
            setFirst={true}
          />
        </div>
        <div className="col-span-12 xl:col-span-3 md:gap-2 flex">
          <Button
            variant={"update"}
            className="mt-6 w-full"
            onClick={handleSequenceUpdate}
          >
            UPDATE
          </Button>
        </div>
      </div>

      {ModelName?.map((model, index) => (
        <div key={index} className="mb-2 grid grid-cols-12 gap-2 w-full">
          <div className="col-span-12 xl:col-span-3 md:gap-2 flex">
            <Ainput
              title="Model Name"
              type="text"
              name={`ModelName-${index}`}
              value={model.Modl_Name || ""}
              handleInputChange={handleInputChange1}
              disabled
              className="font-bold"
            />
          </div>
          <div className="col-span-12 xl:col-span-3 md:gap-2 flex">
            <Ainput
              title="Model Code"
              type="text"
              name={`ModelCode-${index}`}
              value={model.Modl_Code || ""}
              handleInputChange={handleInputChange1}
              disabled
              className="font-bold"
            />
          </div>
          <div className="col-span-12 xl:col-span-3 md:gap-2 flex">
            <Ainput
              title="PREVIOUS SEQ NO."
              type="text"
              name={`form21_etc1-${index}`}
              value={model.Form21_Etc1 || ""}
              handleInputChange={handleInputChange1}
              disabled
              className="font-bold"
            />
          </div>
          <div className="col-span-12 xl:col-span-3 md:gap-2 flex">
            <Ainput
              title="NEW SEQUENCE NO."
              type="number"
              name={`sequence-${index}`}
              value={other.sequence?.[index] || ""}
              handleInputChange={handleInputChange1}
              className="font-bold"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default Sequence;
