import React from 'react'
import { LuDownload } from "react-icons/lu";
import ButtonComp from '@/component/Buttons/ButtonComp';

import arrow from "@/assets/arrow.png";
import hero from "@/assets/hero.png";
import herobg from "@/assets/herobg.png";
import ellipse from "@/assets/Ellipse.png";
import { BsArrowDown } from "react-icons/bs";
import { useTranslation } from 'react-i18next';

function Hero({ id }) {
    const { t } = useTranslation();

    return (
        <main id={id} className="hero-section px-12 md:px-17 bg-primary flex max-lg:flex-col max-lg:items-center min-h-screen relative">
            <div className="relative pb-18 mt-[120px] lg:pl-24 flex flex-col gap-12 lg:w-3/5 z-2000">
                <h1 className='text-gray text-large/15 md:text-xlarge/25'>
                    {t("creativeUI")}
                    <span className='text-secondary md:block'>{t("designer")}</span>
                </h1>
                <div className='flex flex-wrap items-center gap-6'>
                    <ButtonComp title={t("hireMe")} className="bg-secondary" />
                    <ButtonComp title={t("downloadCV")} icon={<LuDownload />} className="bg-dark-gray/75" />
                </div>
                <img src={arrow} alt="arrow" className='absolute top-17 max-lg:-left-20 left-0 max-md:hidden' />
                <div className='lg:absolute p-4 flex items-center justify-center bg-dark-gray/75 backdrop-blur- left-[410px] bottom-0'>
                    <BsArrowDown size={35} fill='var(--gray)' />
                </div>
            </div>

            <div className="max-lg:hidden relative pb-18 flex justify-start items-end w-full lg:w-2/5">
                <img src={hero} alt="hero" className='absolute z-10 bottom-0' />
                <img src={herobg} alt="hero background" className='absolute bottom-35 right-0 z-0' />
                <img src={ellipse} alt="hero background" className='absolute bottom-22 left-0 z-0' />
            </div>
        </main>
    );
}


export default Hero