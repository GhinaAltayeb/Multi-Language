import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useState } from "react";
import { GrLanguage } from "react-icons/gr";
import ThemeToggle from "../Theme/ThemeToggle";


const links = [
    { label: "home", href: "/" },
    { label: "aboutMe", href: "/about" },
    { label: "contact", href: "/contact" },
]

export default function Navbar() {
    const { i18n, t } = useTranslation();
    const [dropdownOpen, setDropdownOpen] = useState(false)
    const lang = localStorage.getItem('lng') || "en"

    const changeLanguage = (lang) => {
        i18n.changeLanguage(lang)
        localStorage.setItem("lng", lang);
    }

    return (
        <>
            <nav
                className="px-12 md:px-24 py-6  bg-primary w-full h-[100px] inset-0 z-40 font-semibold
                        flex flex-wrap items-center justify-between border border-b-gray/10"
            >
                <NavLink
                    to="/"
                    className="text-gray text-medium font-bold capitalize  hover:text-secondary transition"
                >
                    {t("SaulDesign")}
                </NavLink>
                <div className="flex items-center gap-12">
                    {links.map((link) => (
                        <NavLink
                            to={link.href}
                            key={link.href}
                            className="text-gray text-noraml font-normal capitalize  hover:text-secondary transition"
                        >
                            {t(link.label)}
                        </NavLink>
                    ))}

                    {/* select language */}
                    <div className='flex justify-between items-center gap-3'>
                        <DropdownMenu open={dropdownOpen} onOpenChange={setDropdownOpen}>
                            <DropdownMenuTrigger className='text-gray text-noraml font-normal focus-visible:border-none! menu flex items-center gap-3 cursor-pointer py-0.5 px-2' >
                                <GrLanguage />
                                {t(lang)}
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="drop-down-content bg-dark-gray/75 border-gray rtl:text-right">
                                <DropdownMenuLabel className="text-normal! text-secondary">{t("language")}</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={() => changeLanguage("ar")}>{t("arabic")}</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => changeLanguage("en")}>{t("english")}</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => changeLanguage("de")}>{t("german")}</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => changeLanguage("it")}>{t("italian")}</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => changeLanguage("es")}>{t("spanish")}</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>

                        {/* toggle theme */}
                        <ThemeToggle />
                    </div>
                </div>
            </nav>
        </>
    );
}
