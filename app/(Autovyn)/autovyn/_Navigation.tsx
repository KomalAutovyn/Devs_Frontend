import Navbar from "./_Navbar";
import NextBreadcrumb from "@/components/molecule/convertBreadcrumb";

const Navigation = ({ children }) => {
  return (
    <Navbar>
      <NextBreadcrumb
        homeElement={"Branch"}
        separator={<span> |</span>}
        activeClasses="text-primary"
        containerClasses="flex py-1 from-bg-yellow to-bg-dark"
        listClasses="hover:underline mx-2 font-bold text-xs mt-1 md:text-base md:mt-0"
        capitalizeLinks
      />
      {children}
    </Navbar>
  );
};

export default Navigation;
