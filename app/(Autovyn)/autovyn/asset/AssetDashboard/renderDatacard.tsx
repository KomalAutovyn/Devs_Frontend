import Image from 'next/image';
const renderDataCard = ({ title, icon, currentValue, color }) => {
    return (
        <div
            key={title}
            className={`col-span-12 lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg py-2 shadow-md dark:bg-primary dark:bg-opacity-10 flex justify-start items-center gap-4`}
            style={{ borderBottom: `4px solid ${color}` }} // Use inline style for border color
        >
            <div className="flex items-center justify-between px-1">
                <Image
                    src={`https://erp.autovyn.com/backend/fetch?filePath=${icon}`}
                    alt={title}
                    height={50}
                    width={50}
                    className="rounded-lg border-2 border-body-color shadow-lg object-cover"
                />
                <p className="text-gray-600 px-2 dark:text-gray-400 uppercase font-semibold flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
                    {title}
                </p>
                <p className="text-2xl uppercase font-bold flex items-center gap-x-2 text-ellipsis whitespace-nowrap" style={{ color }}>
                    {currentValue}
                </p>
            </div>
        </div>
    );
};

export default renderDataCard
