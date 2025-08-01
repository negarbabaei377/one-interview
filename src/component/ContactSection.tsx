import React from 'react';
import TitleSection from "@/component/TitleSection";
import Image from "next/image";
import mapImage from "@/../public/assets/image/map&logo.svg";
import linkedinIcon from "@/../public/assets/icons/linkedin.svg";
import xIcon from "@/../public/assets/icons/x.svg";
import smsIcon from "@/../public/assets/icons/sms.svg";
import callIcon from "@/../public/assets/icons/call-icon.svg";
import telegramIcon from "@/../public/assets/icons/telegram.svg";
import whatsappIcon from "@/../public/assets/icons/whatsapp.svg";
import ContactForm from "@/component/ContactForm";


const ContactSection = () => {
    return (
        <div className="w-full pr-28 flex flex-col items-end mt-26">
            <TitleSection title="تماس با ما"
                          description={".با ما در تماس باشید"}/>
            <p className="mt-[-1.5rem]">.گفت‌وگو، آغاز هر پیوند است</p>
            <p>.اگر پرسشی دارید، مایلید بیشتر درباره ما بدانید یا ایده‌ای در ذهن دارید، خوشحال می‌شویم از شما بشنویم</p>
            <div className="w-full h-full flex justify-between pl-14">
                <div className="flex flex-col h-[80vh] justify-around items-center">
                    <div className="mt-[-20px]"><Image src={mapImage}
                                                       alt={"map image"}
                                                       width={500}
                                                       height={100}/></div>
                    <div className="w-[60%] flex justify-between items-center mt-4">
                        <div className="flex items-center justify-center bg-[#F5F5F5] w-[36px] h-[36px] rounded-full">
                            <Image src={linkedinIcon}
                                   alt={"linkedin icon"}
                                   width={17}/></div>
                        <div className="flex items-center justify-center bg-[#F5F5F5] w-[36px] h-[36px] rounded-full cursor-pointer">
                            <Image src={xIcon}
                                   alt={"x icon"}
                                   width={17}/></div>
                        <div className="flex items-center justify-center bg-[#F5F5F5] w-[36px] h-[36px] rounded-full cursor-pointer">
                            <Image src={smsIcon}
                                   alt={"sms icon"}
                                   width={18}/></div>
                        <div className="flex items-center justify-center bg-[#F5F5F5] w-[36px] h-[36px] rounded-full cursor-pointer">
                            <Image src={callIcon}
                                   alt={"call icon"}
                                   width={17}/></div>
                        <div className="flex items-center justify-center bg-[#F5F5F5] w-[36px] h-[36px] rounded-full cursor-pointer">
                            <Image src={telegramIcon}
                                   alt={"telegram icon"}
                                   width={17}/></div>
                        <div className="flex items-center justify-center bg-[#F5F5F5] w-[36px] h-[36px] rounded-full cursor-pointer">
                            <Image src={whatsappIcon}
                                   alt={"whatsapp icon"}
                                   width={17}/></div>
                    </div>
                </div>
                <ContactForm/>
            </div>
        </div>
    );
};

export default ContactSection;