import TitleSection from "./TitleSection";
import arrowIcon from "@/../public/assets/icons/company-hover.svg";
import Image from "next/image";

const companies: string[] = ["ترابری", "ترابری", "رسانه", "مالی اعتباری", "ترابری"];
const CompaniesGroup = () => {
    return (
        <div className="flex justify-between items-center w-full pl-28 text-[#FFFFFF] mb-6 relative">
            {companies.map((item, index) => {
                return (
                    <div key={index}
                         className="group w-[16%] h-[50px] bg-[#141414] hover:bg-[#F5F5F5] hover:text-[#000000] rounded-xl text-[20px] flex items-center justify-center hover:justify-between cursor-pointer hover:pr-8 hover:pl-4  transition duration-300">
                        <span className="hidden group-hover:block"><Image src={arrowIcon}
                                                                          alt={"arrow icon"}
                                                                          width={35}
                                                                          height={30}/></span>
                        <span>{item}</span>
                    </div>
                )
            })}
        </div>
    )
}

const CategorySection = () => {
    return (
        <div className="h-[40vh] mt-18 pr-28 flex flex-col items-end bg-no-repeat bg-contain"
             style={{backgroundImage: "url('/assets/background/pattern_1.png')", backgroundPosition: 'left'}}>
            <TitleSection title={"دسته بندی شرکت ها"}
                          description={"جمله کوتاه یا یک تایتل"}/>
            <CompaniesGroup/>
            <CompaniesGroup/>
        </div>
    )
}
export default CategorySection;