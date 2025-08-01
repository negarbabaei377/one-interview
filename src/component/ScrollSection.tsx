import React, {ReactNode} from 'react';
import TitleSection from "@/component/TitleSection";
import oneLogo from "@/../public/assets/logo/Logo-buildingsection.svg";
import Image from "next/image";
import arrowIcon from "@/../public/assets/icons/arrow-left.svg";


const CompanyCard = () => {
    return (
        <div className="group bg-[#FFFFFF] w-[30%] h-[230px] rounded-2xl flex flex-col items-center justify-around p-4 cursor-pointer">
            <div>
                <Image src={oneLogo}
                       alt={"one logo"}
                       width={100}
                       height={100}/>
            </div>
            <div className="text-[12px] text-right w-[90%]">دات‌وان ریل، هواپیمایی ریلی ایران، سفری را فراتر از تصور رقم می‌زند؛ سفری که سرعت، دقت و آسایش پروازهای هوایی را به دنیای ریلی می‌آورد</div>
        </div>
    )
}

const PresentCompany = ({children}: { children: ReactNode }) => {
    return (
        <div className="flex flex-col justify-between items-end relative mb-12">
            {children}
            <div className="absolute left-0 top-[3rem]"><Image src={arrowIcon}
                                                               alt={"arrow logo"}
                                                               width={23}
                                                               height={25}/></div>
            <div className="flex items-center justify-between mt-[-20px] w-full">
                <CompanyCard/>
                <CompanyCard/>
                <CompanyCard/>
            </div>
        </div>
    )
}

const ScrollSection = () => {
    return (
        <div className="relative bg-[#F5F5F5] w-[65%] mt-6 p-8 px-14 h-[90vh] rounded-[2.5rem] overflow-y-auto custom-scrollbar">
            <PresentCompany>
                <TitleSection title={"معرفی شرکت ها"}
                              description={"ترابری"}/>
            </PresentCompany>
            <PresentCompany>
                <TitleSection title={"معرفی شرکت ها"}
                              description={"مالی اعتباری"}/>
            </PresentCompany>
            <PresentCompany>
                <TitleSection title={"معرفی شرکت ها"}
                              description={"ترابری"}/>
            </PresentCompany>
            <PresentCompany>
                <TitleSection title={"معرفی شرکت ها"}
                              description={"ترابری"}/>
            </PresentCompany>
            <PresentCompany>
                <TitleSection title={"معرفی شرکت ها"}
                              description={"ترابری"}/>
            </PresentCompany>
            <PresentCompany>
                <TitleSection title={"معرفی شرکت ها"}
                              description={"ترابری"}/>
            </PresentCompany>
            <PresentCompany>
                <TitleSection title={"معرفی شرکت ها"}
                              description={"ترابری"}/>
            </PresentCompany>
            <PresentCompany>
                <TitleSection title={"معرفی شرکت ها"}
                              description={"ترابری"}/>
            </PresentCompany>
        </div>
    );
};

export default ScrollSection;