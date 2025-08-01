const AboutSection = () => {
    return (
        <div className="flex flex-col justify-between items-center w-[100%] text-[#000000] mt-14 px-28">
            <div className="flex justify-between items-start w-full dir-rtl text-right">
                <div className="w-[70%] text-[17px]">وان، یک گروه اقتصادی ارزش آفرین است (آوان) به واسطه سرمایه گذاری هوشمندانه و ساماندهی خردمندانه، زیرساخت های لازم برای آبادانی و سودرسانی همگانی را فراهم می آورد، تا کسانی که پویا و کوشا هستند، مجال زایش و رویش بیابند.گروه ارزش‌آفرین وان یک سازمان دوراندیش است که با شعار»آسایش برای همگان« نقشی محوری در زمینه‌های کلیدی مانند حمل و نقل، پولی-مالی، سرمایه‌گذاری، کارآفرینی، توسعه تجارت بین‌المللی، رسانه، فناوری و ارتباطات ایفا خواهد نمود
                </div>
                <h1 className="w-[30%] text-4xl leading-12">گروه <br/>ارزش آفرین وان</h1>
            </div>
            <div style={{backgroundImage: "url('/assets/background/bg-framer130.png')"}}
                 className="mt-16 text-center w-full h-[19vh] bg-[#F5F5F5] rounded-xl text-[19px] flex items-center justify-center relative bg-no-repeat bg-[center_bottom_-10px] mb-8">:ارزندگی، قطب نمای ما در ‌وان است و هر فعالیتی به سمت ارزش‌آفرینی و افزودن ارزشی به جهان امروز ؛ چرا که باور داریم<br/>
                «.فردا، فرزند امروز است»
            </div>
        </div>
    )
}
export default AboutSection;