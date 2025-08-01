import React from 'react';
import Image from "next/image";
import logo from "@/../public/assets/logo/footer-logo.svg";
import smsIcon from "@/../public/assets/icons/sms.svg";
import locationIcon from "@/../public/assets/icons/location.svg";
import callIcon from "@/../public/assets/icons/call-icon.svg";

const Links = () => {
    return (
        <div className="flex flex-col items-end">
            <div className="font-extrabold">لینک ها</div>
            <div className="text-[13px] mt-2">www.link.com</div>
            <div className="text-[13px] mt-[0.1rem]">www.link.com</div>
            <div className="text-[13px] mt-[0.1rem]">www.link.com</div>
            <div className="text-[13px] mt-[0.1rem]">www.link.com</div>
            <div className="text-[13px] mt-[0.1rem]">www.link.com</div>
        </div>
    )
}

const Footer = () => {
    return (
        <div className="flex flex-col items-center justify-between w-full px-28 mt-[-30px] -z-50 bg-no-repeat">
            <div style={{backgroundImage: "url('/assets/background/pattern_footer.svg')"}}
                 className="w-full h-[40vh]"></div>
            <div className="mt-[-70px] mb-10"><Image src={logo}
                                                     alt={"logo"}
                                                     width={200}
                                                     height={250}/></div>
            <div className="flex justify-around items-center w-full mb-10">
                <div className="flex flex-col items-center justify-between">
                    <Image src={smsIcon}
                           alt={"sms icon"}
                           width={25}
                           height={30}/>
                    <p className="text-[13px] mt-2">info1@one-holding.ir</p>
                </div>
                <div className="flex flex-col items-center justify-between">
                    <Image src={locationIcon}
                           alt={"location icon"}
                           width={25}
                           height={30}/>
                    <p className="text-[13px] mt-2">تهران، جهان کودک، برج دات وان</p>
                </div>
                <div className="flex flex-col items-center justify-between">
                    <Image src={callIcon}
                           alt={"call icon"}
                           width={25}
                           height={30}/>
                    <p className="text-[13px] mt-2">021-42101000</p>
                </div>
            </div>
            <div className="flex justify-between items-center w-full px-26 mt-10">
                <Links/>
                <Links/>
                <Links/>
                <div className="flex flex-col items-end">
                    <div className="font-extrabold">دسترسی سریع</div>
                    <div className="text-[13px] mt-2">تماس با ما</div>
                    <div className="text-[13px] mt-[0.1rem]">درباره ما</div>
                    <div className="text-[13px] mt-[0.1rem]">شرکت ها</div>
                    <div className="text-[13px] mt-[0.1rem]">استخدام</div>
                    <div className="text-[13px] mt-[0.1rem]">اخبار</div>
                </div>
            </div>
            <div className="flex items-center justify-center w-full mt-20 mb-10 px-4">
                <div className="h-[1.5px] bg-[#000000] flex-1"/>
                <p className="mx-3 text-[#000000] text-[14px] whitespace-nowrap">
                    <span className="mr-1 text-[10px]">@</span>
                    هر واژه، هر تصویر، هر پیوند، متعلق به گروه ارزش آفرینی وان است
                </p>
                <div className="h-[1.5px] bg-[#000000] flex-1"/>
            </div>
        </div>
    );
};

export default Footer;