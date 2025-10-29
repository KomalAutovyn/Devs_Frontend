"use client";

import MediumTitle from "../atoms/MediumTitle";
import Cardlist from "../molecule/cadrlist";
import Cardlist2 from "../molecule/cadrlist2";
import Cardlist3 from "../molecule/cadrlist3";

const Dashboard = ({ pageTitle, menuItems1, menuItems2, menuItems3 }) => {
  const handleItemClick2 = (item) => {
    console.log(item);
  };
  const handleItemClick1 = (item) => {
    console.log(item);
  };
  const handleItemClick3 = (item) => {
    console.log(item);
  };
  return (
    <main>
      <div className="text-center">
        <MediumTitle text={pageTitle} />
      </div>

      <div className=" w-full flex flex-wrap  rounded-tl  grid-flow-col auto-cols-max  gap-4">
        {menuItems1.map((item, index) => (
          <Cardlist
            key={index}
            title={item.title}
            description={item.description}
            onItemClick={handleItemClick1}
          />
        ))}
      </div>
      <div className=" w-full flex flex-wrap  rounded-tl  grid-flow-col auto-cols-max  gap-4 mt-4">
        {menuItems2.map((item, index) => (
          <Cardlist2
            key={index}
            title={item.title}
            onItemClick={handleItemClick1}
          />
        ))}
      </div>

      {/* <main className="w-full h-1/2 px-2 flex relative">
        <div className="h-full w-full  flex flex-wrap items-start justify-start rounded-tl  grid-flow-col auto-cols-max ">
          {menuItems3.map((item, index) => (
            <Cardlist3
              key={index}
              title={item}
              onItemClick={handleItemClick3}
            />
          ))}
        </div>
      </main> */}
    </main>
  );
};

export default Dashboard;
