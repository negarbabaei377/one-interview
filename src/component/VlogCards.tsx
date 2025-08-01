import React from 'react';
import Image from "next/image";
import lightArrow from "@/../public/assets/icons/arrow-icon.svg";
import calendarIcon from "@/../public/assets/icons/calendar-edit.svg";

const titles: string[] = ["گردشگری", "فرودگاه", "سفر", "هواپیما"]

export const VlogCardUp = () => {
    return (
        <div className="flex justify-between items-center w-full h-[36vh]">
            <div className="w-[47%] h-full rounded-3xl bg-[#F5F5F5] bg-no-repeat bg-contain relative"
                 style={{backgroundImage: "url('/assets/background/Card-vlog2.png')", backgroundPosition: 'left'}}>
                <div className="flex flex-col items-end w-full pt-8 pr-8">
                    <div className="w-[57%] flex justify-between items-center pl-4">
                        {titles.map((item, index) => {
                            return (
                                <div key={index}
                                     className="w-[73px] h-[25px] text-[13px] flex items-center justify-center text-[#000000] bg-[#FFFFFF] rounded-[0.6rem]">{item}</div>
                            )
                        })}
                    </div>
                    <h2 className="text-[#000000] mt-6 mb-2 text-[22px] w-[57%] text-right">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ</h2>
                    <p className="text-[#000000] text-[14px] w-[57%] text-right leading-[1.6rem]">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با <br/>...استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه
                    </p>
                    <div className="text-[#000000] text-[11px] mt-4 flex items-center space-x-1">
                        <div>1404</div>
                        <div>فروردین</div>
                        <div>24</div>
                        <div><Image src={calendarIcon}
                                    alt="calendar icon"
                                    width={11}
                                    height={11}/></div>
                    </div>
                </div>
                <div className="absolute left-8 bottom-6"><Image src={lightArrow}
                                                                 alt="light arrwo icon"
                                                                 width={40}
                                                                 height={40}/></div>
            </div>
            <div className="w-[47%] h-full rounded-3xl bg-[#141414] bg-no-repeat bg-contain relative"
                 style={{backgroundImage: "url('/assets/background/Card-vlog1.png')", backgroundPosition: 'left'}}>
                <div className="flex flex-col items-end w-full pt-8 pr-8">
                    <div className="w-[57%] flex justify-between items-center pl-4">
                        {titles.map((item, index) => {
                            return (
                                <div key={index}
                                     className="w-[73px] h-[25px] text-[13px] flex items-center justify-center text-[#000000] bg-[#FFFFFF] rounded-[0.6rem]">{item}</div>
                            )
                        })}
                    </div>
                    <h2 className="text-[#FFFFFF] mt-6 mb-2 text-[22px]">!لورم ایپسوم متن ساختگی</h2>
                    <p className="text-[#FFFFFF] text-[14px] w-[57%] text-right leading-[1.6rem]">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله <br/>...در ستون و سطرآنچنان که لازم است
                    </p>
                </div>
                <div className="absolute left-8 bottom-6"><Image src={lightArrow}
                                                                 alt="light arrwo icon"
                                                                 width={40}
                                                                 height={40}/></div>
            </div>
        </div>
    );
};

export const VlogCardDown = () => {
    return (
        <div className="w-full h-[36vh] flex justify-between items-center mt-8">
            <div className="w-[32%] h-full rounded-3xl bg-[#F5F5F5] bg-no-repeat bg-contain relative"
                 style={{backgroundImage: "url('/assets/background/leftCard-bg.png')", backgroundPosition: 'bottom'}}>
                <div className="flex flex-col items-end w-full pt-6 pr-8">
                    <h2 className="text-[#000000] mt-6 mb-2 text-[22px] w-[57%] text-right">مشاهده اخبار و <br/>مقالات بیشتر
                    </h2>
                </div>
                <div className="absolute left-8 top-13"><Image src={lightArrow}
                                                               alt="light arrwo icon"
                                                               width={60}
                                                               height={60}/></div>
            </div>
            <div className="w-[32%] h-full rounded-3xl bg-[#F5F5F5] bg-no-repeat bg-contain relative"
                 style={{backgroundImage: "url('/assets/background/middleCard-bg.png')", backgroundPosition: 'bottom'}}>
                <div className="flex flex-col items-end w-full pt-6 px-8">
                    <div className="flex justify-between items-center w-full">
                        <div className="text-[#000000] text-[11px] flex items-center space-x-1">
                            <div>1404</div>
                            <div>فروردین</div>
                            <div>24</div>
                            <div><Image src={calendarIcon}
                                        alt="calendar icon"
                                        width={11}
                                        height={11}/></div>
                        </div>
                        <div className="w-[48%] flex justify-between items-center pl-4">
                            <div className="w-[73px] h-[25px] text-[13px] flex items-center justify-center text-[#000000] bg-[#FFFFFF] rounded-[0.6rem]">دات وان سفر</div>
                            <div className="w-[73px] h-[25px] text-[13px] flex items-center justify-center text-[#000000] bg-[#FFFFFF] rounded-[0.6rem]">تاکسی</div>
                        </div>
                    </div>
                    <h2 className="text-[#000000] mt-4 mb-2 text-[22px] w-[57%] text-right">!لورم ایپسوم متن ساختگی</h2>
                </div>
                <div className="absolute left-8 bottom-6"><Image src={lightArrow}
                                                                 alt="light arrwo icon"
                                                                 width={40}
                                                                 height={40}/></div>
            </div>
            <div className="w-[32%] h-full rounded-3xl bg-[#F5F5F5] bg-no-repeat bg-contain relative"
                 style={{backgroundImage: "url('/assets/background/rightCard-bg.png')", backgroundPosition: 'bottom'}}>
                <div className="flex flex-col items-end w-full pt-6 px-8">
                    <div className="flex justify-between items-center w-full">
                        <div className="text-[#000000] text-[11px] flex items-center space-x-1">
                            <div>1404</div>
                            <div>فروردین</div>
                            <div>24</div>
                            <div><Image src={calendarIcon}
                                        alt="calendar icon"
                                        width={11}
                                        height={11}/></div>
                        </div>
                        <div className="w-[48%] flex justify-between items-center pl-4">
                            <div className="w-[73px] h-[25px] text-[13px] flex items-center justify-center text-[#000000] bg-[#FFFFFF] rounded-[0.6rem]">لحظه تی وی</div>
                            <div className="w-[73px] h-[25px] text-[13px] flex items-center justify-center text-[#000000] bg-[#FFFFFF] rounded-[0.6rem]">سینما</div>
                        </div>
                    </div>
                    <h2 className="text-[#000000] mt-4 mb-2 text-[22px] w-[57%] text-right">!لورم ایپسوم متن ساختگی</h2>
                </div>
                <div className="absolute left-8 bottom-6"><Image src={lightArrow}
                                                                 alt="light arrwo icon"
                                                                 width={40}
                                                                 height={40}/></div>
            </div>
        </div>
    )
}

