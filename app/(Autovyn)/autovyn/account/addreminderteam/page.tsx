"use client";
import { FaUsers } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import Ainput from "@/components/atoms/Input";
import SmallTitle from "@/components/atoms/smallTitle";
import { useEffect, useState } from "react";
import DataTable from "@/components/Templates/reactTable";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import SelectSearch from "@/components/atoms/Select";
import axios from "axios";
import { useToast } from "@/components/ui/use-toast";

const Frequencyoption = [
  { value: "daily", label: "Daily" },
  { value: "onetime", label: "One-Time" },
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
];

interface Reminder {
  reminder_id: string | null;
  reminder_name: string | null;
  date: string | null;
  time: string | null;
  frequency: string | null;
  validity: string | null;
  description: string | null;
  user_id: string | null;
  recipientEmail: string | null
}

export default function CardDemo() {
  const user = useCurrentUser();
  const { toast } = useToast();

  const intialreminderdata = {
    reminder_id: null,
    reminder_name: null,
    date: null,
    time: null,
    frequency: null,
    validity: null,
    description: null,
    user_id: user?.id || null,
    recipientEmail: null
  };
  const [reminderdata, setReminderdate] =
    useState<Reminder>(intialreminderdata);

  const [tabledata, setTabledata] = useState([]);
  const [name, setName] = useState("Save")

  const fetchdata = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/reminder/reminder`,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
          params: {
            user_code: user?.id,
          },
        }
      );
      setTabledata(response?.data);
    } catch (err) {
      setTabledata([]);
      console.log(err);
    }
  };
  useEffect(() => {
    fetchdata();
  }, []);

  const handleInputChange = (name, value) => {
    setReminderdate((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const columns = [
    {
      Header: "Reminder",
      accessor: "reminder_name",
      width: 20,
      align: "start",
    },
    {
      Header: "date",
      accessor: "date",
      width: 20,
      align: "start",
      Cell: (row) => {
        // Convert the INST_DATE to the desired format "dd/mm/yyyy"
        const date = new Date(row.value);
        const formattedDate = `${date.getDate().toString().padStart(2, "0")}/${(
          date.getMonth() + 1
        )
          .toString()
          .padStart(2, "0")}/${date.getFullYear()}`;
        return <span>{formattedDate}</span>;
      },
    },
    {
      Header: "frequency",
      accessor: "frequency",
      width: 10,
      align: "start",
    },
    {
      Header: "Validity",
      accessor: "validity",
      width: 10,
      align: "start",
    },
    {
      Header: "Delete",
      accessor: "act_out_time",
      width: 5,
      Cell: ({ row }) => {
        const { reminder_id } = row.original;
        return (
          <button
            className="uppercase bg-exit py-1 px-2 rounded  font-bold text-white shadow hover:bg-slate-900/90 transition-transform transform hover:-rotate-1 hover:scale-105 dark:bg-slate-50 dark:bg-primary dark:hover:bg-slate-50/90"
            onClick={() => handleOutButtonClick(reminder_id)}
          >
            delete
          </button>
        );

      },
    },
  ];
  const handleOutButtonClick = async (reminder_id) => {
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/reminder/deletereminder`,
        { reminder_id: reminder_id },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      toast({
        title: "Reminder Deleted Successfully",
        variant: "default",
      });

      await fetchdata()
    } catch (err) {
      toast({
        title: "Cannot Deleted Reminder ",
        variant: "destructive",
      });

    }
  }

  const handleTableClick = (row) => {
    setReminderdate(row)
    setName("update")
  };
  const addreminder = async () => {
    if (reminderdata.reminder_name == '' || reminderdata.reminder_name == null) {
      toast({
        title: "Enter Reminder Name",
        variant: "destructive",
      });
    } else if (reminderdata.date == '' || reminderdata.date == null) {
      toast({
        title: "Enter date",
        variant: "destructive",
      });
    }
    else if (reminderdata.time == '' || reminderdata.time == null) {
      toast({
        title: "Enter time",
        variant: "destructive",
      });
    }
    else {
      try {
        await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/reminder/addreminderforotherpost`,
          reminderdata,
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        toast({
          title: "Reminder Added Successfully",
          variant: "default",
        });
        setReminderdate(intialreminderdata);
        await fetchdata()
        setName("save")
      } catch (err) {
        toast({
          title: "Cannot Add Reminder ",
          variant: "destructive",
        });
        setReminderdate(intialreminderdata);
      }
    }
  };

  return (
    <main className="grid grid-cols-12 w-full">
      <div className="col-span-12 xl:col-span-4">
        <div className="justify-center bg-off dark:bg-primary dark:bg-opacity-10 mx-2 px-2 shadow rounded-lg">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 ">
            <div className="grid grid-cols-12 gap-0 p-1 rounded-md">
              <div className="col-span-12 xl:col-span-12 md:col-span-6 md:gap-2">
                <div className="p-1 flex justify-between gap-x-4">
                  <FaUsers size={34} className="" title="Payroll" />
                  <h1 className=" font-bold text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
                    Reminder For Team
                  </h1>
                  <Button variant={"update"} onClick={() => {
                    setReminderdate(intialreminderdata)
                    setName("save")
                  }
                  } >
                    ADD New
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-12 xl:col-span-10 md:col-span-10 md:gap-2">
            <div className="p-1">
              <SmallTitle text={`Reminder`} />
            </div>
          </div>

          <div className="col-span-12 xl:col-span-12 md:col-span-12 md:gap-2">
            <hr className="bg-body-color" />
          </div>

          <div className="col-span-12 xl:col-span-6 md:col-span-6 md:gap-2">
            <div className="p-1"></div>
          </div>

          <div className="col-span-12  md:gap-2">
            <div className="p-1">
              <Ainput
                value={reminderdata.reminder_name}
                handleInputChange={handleInputChange}
                title="Enter Reminder Title"
                name={"reminder_name"}
                type="text"
              />
            </div>
          </div>
          <div className="col-span-12  md:gap-2">
            <div className="p-1">
              <Ainput
                value={reminderdata.recipientEmail}
                handleInputChange={handleInputChange}
                title="Enter Email Addresses"
                name={"recipientEmail"}
                type="text"
              />
            </div>
          </div>

          <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
            <div className="p-1">
              <Ainput
                handleInputChange={handleInputChange}
                value={reminderdata.date}
                title="Date"
                name={"date"}
                type="date"
                disabled={true}
              />
            </div>
            <div className="p-1">
              <Ainput
                value={reminderdata.time}
                handleInputChange={handleInputChange}
                type="time"
                title="Time"
                name={"time"}
              />
            </div>
          </div>

          <div className="col-span-12 xl:col-span-6 md:col-span-6 md:gap-2">
            <div className="p-1">
              <SelectSearch
                selectedValue={reminderdata.frequency}
                title={"Frequency"}
                name={"frequency"}
                options={Frequencyoption}
                handleInputChange={handleInputChange}
              />
            </div>
          </div>
          <div className="col-span-12 xl:col-span-6 md:col-span-6 md:gap-2">
            <div className="p-1">
              <Ainput
                handleInputChange={handleInputChange}
                value={reminderdata.validity}
                title="validity"
                name={"validity"}
                type="date"
              />
            </div>
          </div>
          <div className="col-span-12 xl:col-span-6 md:col-span-6 md:gap-2">
            <div className="p-1">
              <Ainput
                handleInputChange={handleInputChange}
                value={reminderdata.description}
                title="Description for Reminder"
                name={"description"}
                type="text"
              />
            </div>
          </div>
          <div className="col-span-12 flex justify-center items-center pb-4">
            <div className="p-1">
              <Button variant={"save"} onClick={addreminder} className="w-full">
                {name} Reminders
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div className="col-span-12 xl:col-span-8">
        <div className="justify-center bg-off dark:bg-primary dark:bg-opacity-10 mx-2 px-2  rounded-lg shadow">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
            <div className="p-1 flex justify-start gap-x-4">
              <FaUsers size={34} className="" title="Payroll" />
              <h1 className=" font-bold text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
                My Reminder
              </h1>
            </div>
          </div>

          <div className="col-span-12 xl:col-span-12 py-12">
            <DataTable
              columns={columns}
              data={tabledata}
              onRowDoubleClick={handleTableClick}
            />
            <div className="py-1.5"></div>

          </div>
        </div>
      </div>
    </main>
  );
}
