const XsTitle = ({ text }) => {
  return (
    <h6 className="text-xs mt-1 mb-0.5 font-bold uppercase focus:ring w-full ease-linear transition-all duration-150 text-ellipsis whitespace-nowrap">
      {text}
    </h6>
  );
};

export default XsTitle;
