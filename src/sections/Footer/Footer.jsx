import React from 'react'
import { NavLink } from 'react-router-dom'
import { FiFacebook } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";
import { FiTwitter } from "react-icons/fi";
import { FiYoutube } from "react-icons/fi";
import { BiHomeAlt } from "react-icons/bi";
import { BsPerson } from "react-icons/bs";
import { LuPhone } from "react-icons/lu";
import { useTranslation } from 'react-i18next';

function Footer({ id }) {
    const { t } = useTranslation();
    return (
        <footer id={id} className='footer-section flex flex-col gap-y-7 items-center pt-24 bg-primary border border-t-gray/10'>
            <div>
                <ul className='flex flex-wrap items-center justify-center gap-y-5 gap-x-12 links'>
                    <li>
                        <NavLink  to="/">
                            <BiHomeAlt />
                            {t("home")}
                        </NavLink>
                    </li>
                    <li>
                        <NavLink  to="/">
                            <BsPerson />
                            {t("aboutMe")}
                        </NavLink>
                    </li>
                    <li>
                        <NavLink  to="/">
                            <LuPhone />
                            {t("contact")}
                        </NavLink>
                    </li>
                </ul>
            </div>
            <div>
                <ul className='icons flex items-center gap-6'>
                    <li>
                        <NavLink to="/"><FiFacebook /></NavLink>
                    </li>
                    <li>
                        <NavLink to="/"><FaInstagram fill='var(--gray)' /></NavLink>
                    </li>
                    <li>
                        <NavLink to="/"><FiTwitter /></NavLink>
                    </li>
                    <li>
                        <NavLink to="/"><FiYoutube /></NavLink>
                    </li>
                </ul>
            </div>
            <span className='text-normal text-gray/75 sm:self-end text-center py-12 px-15'>
                {t("terms")}
            </span>
        </footer>
    )
}

export default Footer