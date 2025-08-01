import React from 'react';
import Image from "next/image";
import towerImage from "@/../public/assets/image/Tower.svg";
import ScrollSection from "@/component/ScrollSection";

const BuildingSection = () => {
    return (
        <div className="mt-28 px-22 pl-28 w-full h-[95vh] flex items-start justify-between overflow-hidden">
            <ScrollSection/>
            <div><Image src={towerImage}
                        alt={"one tower image"}
                        width={300}
                        height={100}/></div>
        </div>
    );
};

export default BuildingSection;