import React from 'react';
import {VlogCardDown, VlogCardUp} from "@/component/VlogCards";
import TitleSection from "@/component/TitleSection";

const VlogSection = () => {
    return (
        <div className="w-full mt-18 mb-10 px-28 flex flex-col items-end">
            <TitleSection title={"وبلاگ"}
                          description={"جمله کوتاه یا یک تایتل"}/>
            <VlogCardUp/>
            <VlogCardDown/>
        </div>
    );
};

export default VlogSection;