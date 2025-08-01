const TitleSection = ({title, description}: { title: string, description: string }) => {
    return (
        <div className="w-[17%] mt-1 mb-8 text-right">
            <div className="flex items-center justify-between border-none relative">
                <span className="text-sm text-[#939393]">{title}</span>
                <div className="w-full flex items-center gap-2 flex-1 ml-4">
                    <div className="w-[4px] h-[4px] bg-[#939393] rotate-45 mr-[-8px] ml-[-5px]"/>
                    <div className="h-[1.4px] bg-gray-300 flex-1"/>
                </div>
                <span className="text-[7px] text-black font-semibold tracking-wide absolute right-0 bottom-4">
          ONE GROUP
        </span>
            </div>
            <h2 className="mt-3 text-[29px] font-bold text-black">
                {description}
            </h2>
        </div>
    );
};
export default TitleSection;