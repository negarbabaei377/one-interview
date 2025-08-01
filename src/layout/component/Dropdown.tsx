'use client'
import {useEffect, useState} from "react";

type Language = {
    code: string;
    name: string;
    label: string;
};

const languages: Language[] = [
    {code: "fa", name: "فارسی", label: "فا"},
    {code: "en", name: "English", label: "En"},
    {code: "ar", name: "Arabic", label: "Ar"},
    {code: "ru", name: "Russian", label: "Ru"},
    {code: "tr", name: "Turkish", label: "Tr"},
];

const Dropdown = () => {
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState<Language>(languages[0]);

    useEffect(() => {
        function handleClick(event: MouseEvent) {
            const target = event.target as HTMLElement;
            if (!target.closest("#dropdown-button")) {
                setOpen(false);
            }
        }

        if (open) {
            document.addEventListener("click", handleClick);
        } else {
            document.removeEventListener("click", handleClick);
        }

        return () => {
            document.removeEventListener("click", handleClick);
        };
    }, [open]);

    const toggleOpen = () => setOpen(!open);
    const selectLang = (lang: Language) => {
        setSelected(lang);
        setOpen(false);
    };

    return (
        <div className="relative w-[90px] text-right text-[#000000]">
            <button
                onClick={toggleOpen}
                className={`${open ? "rounded-t-lg" : "rounded-lg"} w-full px-3 py-[1px] bg-[#FFFFFF] shadow-md flex justify-around items-center cursor-pointer`}
            >
                <svg
                    className={`w-5 h-5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M19 9l-7 7-7-7"/>
                </svg>
                <span className="text-[18px]">{selected.label}</span>
            </button>

            {open && (
                <ul className="absolute w-full bg-[#FFFFFF] rounded-b-xl border-t-[#F5F5F5] max-h-60 overflow-auto">
                    {languages.map((lang) => (
                        <li
                            key={lang.code}
                            onClick={() => selectLang(lang)}
                            className="flex justify-between items-center px-3 py-3 cursor-pointer hover:bg-[#F5F5F5] text-[13px]">
                            <span>{lang.name}</span>
                            <span>{lang.label}</span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
export default Dropdown;