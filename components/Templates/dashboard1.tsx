"use client";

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
    <main className="w-full">
      <main className="w-full h-1/2 flex relative ">
        <div className="h-1/2 w-1/2 m-2 flex flex-wrap items-start justify-start rounded-tl  grid-flow-col auto-cols-max gap-x-4 gap-4">
          {menuItems1.map((item, index) => (
            <Cardlist
              key={index}
              title={item.title}
              description={item.description}
              onItemClick={handleItemClick1}
            />
          ))}
        </div>
        <div className="h-1/2 w-1/2 m-2  flex flex-wrap items-start justify-start rounded-tl  grid-flow-row auto-cols-max gap-4">
          {menuItems2.map((item, index) => (
            <Cardlist2
              key={index}
              title={item}
              onItemClick={handleItemClick2}
            />
          ))}
        </div>
      </main>

      <main className="w-full h-1/2 px-2 flex relative">
        <div className="h-full w-full  flex flex-wrap items-start justify-start rounded-tl  grid-flow-col auto-cols-max ">
          {menuItems3.map((item, index) => (
            <Cardlist3
              key={index}
              title={item}
              onItemClick={handleItemClick3}
            />
          ))}
        </div>
      </main>
    </main>
  );
};

export default Dashboard;
