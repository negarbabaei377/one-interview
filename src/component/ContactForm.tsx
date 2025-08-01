'use client';

import React, {useState} from "react";
import Image from "next/image";
import profileIcon from "@/../public/assets/icons/profile.svg";
import categoryIcon from "@/../public/assets/icons/category-form.svg";
import callIcon from "@/../public/assets/icons/call-form.svg";
import emailIcon from "@/../public/assets/icons/email-form.svg";
import requestIcon from "../../public/assets/icons/request-form.svg";
import captchaIcon from "../../public/assets/icons/captcha-form.svg";
import arrowIcon from "../../public/assets/icons/arrow-down-form.svg";
import arrowFocusIcon from "../../public/assets/icons/arrow-focus.svg";
import categoryFocusIcon from "../../public/assets/icons/category-focus.svg";

const CategoryInput = () => {
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState("");
    const options = ["موقعیت شغلی", "ایده و طرح", "انتقادات و پیشنهادات"];

    return (
        <div className="relative">
            <label className="block mb-[0.3rem] font-medium text-[17px] text-right mr-1">:دسته‌بندی</label>
            <div
                className="peer appearance-none border-none focus:ring-1 focus:ring-[#000000] w-full p-2 pr-8 cursor-pointer rounded-xl bg-[#FFFFFF] text-[#9F9F9F] focus:text-[#000000] outline-none text-right"
                tabIndex={0}
                onClick={() => setOpen(!open)}
                onBlur={() => setOpen(false)}
            >
                {selected === "" ? "...دسته بندی را انتخاب کنید |" : selected}
            </div>
            {open && (
                <ul className="text-right absolute z-10 mt-1 w-full bg-white rounded-md">
                    {options.map((item, i) => (
                        <li
                            key={i}
                            className="mx-2 px-2 py-[0.4rem] my-1 hover:bg-[#F5F5F5] cursor-pointer hover:rounded-xl"
                            onMouseDown={() => {
                                setSelected(item);
                                setOpen(false);
                            }}
                        >
                            {item}
                        </li>
                    ))}
                </ul>
            )}

            <span className="absolute right-3 bottom-[0.65rem] peer-focus:hidden">
                        <Image src={categoryIcon}
                               alt={"category icon"}
                               width={18}
                               height={18}/>
                    </span>
            <span className="absolute right-3 bottom-[0.65rem] hidden peer-focus:block">
                        <Image src={categoryFocusIcon}
                               alt={"category focus icon"}
                               width={18}
                               height={18}/>
                    </span>
            <div className="pointer-events-none absolute inset-y-0 left-4 top-[1.9rem] flex items-center pr-3 peer-focus:hidden">
                <Image src={arrowIcon}
                       alt={"arrow icon"}
                       width={22}
                       height={20}/>
            </div>
            <div className="pointer-events-none absolute inset-y-0 left-4 top-[1.9rem] items-center pr-3 hidden peer-focus:flex">
                <Image src={arrowFocusIcon}
                       alt={"arrow focus icon"}
                       width={22}
                       height={20}/>
            </div>
        </div>
    )
}

const FullNameInput = () => {
    return (
        <div className="relative">
            <label className="block mb-[0.3rem] font-medium text-[17px] text-right mr-1">:نام / نام شرکت</label>
            <input
                type="text"
                placeholder="نام  | "
                className="w-full focus:ring-1 focus:ring-[#000000] p-2 pr-8 focus:placeholder-transparent rounded-xl bg-[#FFFFFF] text-[#9F9F9F] outline-none text-right"
            />
            <span className="absolute right-3 bottom-[0.65rem] text-[#9F9F9F]">
                        <Image src={profileIcon}
                               alt={"profile icon"}
                               width={18}
                               height={18}/>
                    </span>
        </div>
    )
}

const EmailInput = () => {
    return (
        <div className="relative">
            <label className="block mb-[0.3rem] font-medium text-[17px] text-right mr-1">:ایمیل</label>
            <input
                type="email"
                placeholder="ایمیل | "
                className="w-full focus:ring-1 focus:ring-[#000000] p-2 pr-8 focus:placeholder-transparent rounded-xl bg-[#FFFFFF] text-[#9F9F9F] outline-none text-right"
            />
            <span className="absolute right-[0.7rem] bottom-[0.65rem] text-[#9F9F9F]">
                        <Image src={emailIcon}
                               alt={"email icon"}
                               width={18}
                               height={18}/>
                    </span>
        </div>
    )
}

const CallNumberInput = () => {
    return (
        <div className="relative">
            <label className="block mb-[0.3rem] font-medium text-[17px] text-right mr-1">:شماره تماس</label>
            <input
                type="tel"
                placeholder="شماره تماس | "
                className="w-full focus:ring-1 focus:ring-[#000000] p-2 pr-8 focus:placeholder-transparent rounded-xl bg-[#FFFFFF] text-[#9F9F9F] outline-none text-right"
            />
            <span className="absolute right-[0.7rem] bottom-[0.65rem] text-[#9F9F9F]">
                        <Image src={callIcon}
                               alt={"call icon"}
                               width={18}
                               height={18}/>
                    </span>
        </div>
    )
}

const RequestInput = () => {
    return (
        <div className="relative">
            <label className="block mb-[0.3rem] font-medium text-[17px] text-right mr-1">:درخواست</label>
            <textarea
                rows={4}
                placeholder="...درخواست خود را وارد کنید |"
                className="focus:ring-1 focus:ring-[#000000] resize-none w-full h-[150px] p-2 pr-8 focus:placeholder-transparent rounded-xl bg-[#FFFFFF] text-[#9F9F9F] outline-none text-right"
            />
            <span className="absolute right-[0.7rem] top-[2.6rem] text-[#9F9F9F]">
                        <Image src={requestIcon}
                               alt={"request icon"}
                               width={18}
                               height={18}/>
                    </span>
        </div>
    )
}

const Captcha = () => {
    return (
        <div className="w-full flex justify-between items-center">
            <button
                type="submit"
                className="w-[25%] mt-4 bg-black text-white text-[18px] py-2 rounded-2xl transition cursor-pointer"
                onClick={(e) => e.preventDefault()}
            >
                ارسال
            </button>
            <div className="flex items-center justify-between px-2 space-x-2 rtl:space-x-reverse w-[55%] h-[80px] bg-[#FAFAFA] rounded-sm border border-[#D6D6D6]">
                <div>
                    <Image src={captchaIcon}
                           alt={"captcha icon"}
                           width={50}
                           height={50}/>
                </div>
                <div className="flex items-center justify-center">
                    <label>من ربات نیستم</label>
                    <input
                        type="checkbox"
                        className="w-5 h-5 ml-2"
                    />
                </div>
            </div>
        </div>
    )
}

export default function ContactForm() {

    return (
        <form className="w-[45%] h-full p-10 bg-[#F5F5F5] rounded-3xl space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <CategoryInput/>
                <FullNameInput/>
                <EmailInput/>
                <CallNumberInput/>
            </div>
            <RequestInput/>
            <Captcha/>
        </form>
    );
}
