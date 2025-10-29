import dynamic from "next/dynamic";

// Dynamically import OrgChart with SSR disabled
const OrgChart = dynamic(() => import("./org"), { ssr: false });

const Hirecy = () => {
  return <OrgChart />;
};

export default Hirecy;
