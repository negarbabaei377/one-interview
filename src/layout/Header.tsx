import React from 'react';
import Image from 'next/image';
import Logo from "@/../public/assets/logo/DotOne-Logo-Black 1.svg";
import Dropdown from "./component/Dropdown";

const navbarList: string[] = ["موقعیت های شغلی", "تماس با ما", "معرفی شرکت ها", "وبلاگ", "درباره ما"]
const Header = () => {
    return (
        <div className="z-100 absolute top-0 left-0 right-0 flex justify-between items-center w-full px-28 pt-6 bg-transparent text-[#FFFFFF]">
            <Dropdown/>
            <ul className="flex items-center justify-between w-[45%]">
                {navbarList.map((item, index) => {
                    return (
                        <li key={index}
                            className="cursor-pointer font-semibold">{item}</li>
                    )
                })}
            </ul>
            <div className="cursor-pointer"><Image src={Logo}
                                                   alt="logo"
                                                   width={60}
                                                   height={50}/></div>
        </div>
    );
};

export default Header;