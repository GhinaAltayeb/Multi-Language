import React from 'react'
import { NavLink } from 'react-router-dom'

import about from '@/assets/about.png'
import aboutbg from '@/assets/aboutbg.png'
import ellipse from "@/assets/Ellipse.png";
import arrow2 from "@/assets/arrow2.png";
import music from "@/assets/music.png";
import lightbulb from "@/assets/lightbulb.png";
import { useTranslation } from 'react-i18next';

function About({ id }) {
    const { t } = useTranslation()

    return (
        <section id={id}
            className='about-section bg-primary gap-y-18 gap-x-36 px-12 md:px-24 pt-32 pb-16 flex max-lg:flex-col'
        >
            <div className='lg:w-1/3 flex flex-col gap-8 md:gap-16 items-start relative'>
                <img src={music} alt="" />

                <div>
                    <h3 className='flex flex-wrap justify-between'>
                        <div>
                            {t("about")}
                            <span> {t("me")}</span>
                        </div>
                        <img src={lightbulb} alt="" />
                    </h3>
                    <p className='text-normal text-gray/75'>
                        {t("loremText")}
                        <NavLink to="/" className='font-bold text-gray'>
                            {t("readMore")}
                        </NavLink>
                    </p>
                </div>
                <img src={arrow2} className=' ml-30 md:ml-44' alt="" />
            </div>

            <div className='max-lg:hidden relative flex justify-center lg:w-2/3'>
                <img src={about} alt="about" className='lg:absolute z-10 bottom-3' />
                <img src={aboutbg} alt="about background" className='absolute bottom-22 z-0' />
                <img src={ellipse} alt="about ellipse" className='absolute bottom-0 z-0' />
            </div>
        </section>
    )
}

export default About