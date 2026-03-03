import React from 'react'
import project from '@/assets/project.png'
import mail from '@/assets/mail.png'
import keyboard from '@/assets/keyboard.png'
import arrow2 from '@/assets/arrow2.png'
import Ellipse from '@/assets/Ellipse2.png'
import { FiSend } from "react-icons/fi";
import ButtonComp from '@/component/Buttons/ButtonComp'
import { useTranslation } from 'react-i18next'

function NewProject() {
    const { t } = useTranslation();
    return (
        <section className='relative px-12 md:px-29 py-64 flex max-lg:flex-col items-center gap-12 bg-primary'>
            <div className="w-full lg:w-1/2">
                <h3 className=''>
                    {t("gotProject")}
                    <span className='md:block'> {t("mind")}</span>
                </h3>
                <div className='relative flex flex-wrap gap-12 z-100 items-start'>
                    <img className='rotate-170 mt-18' src={arrow2} alt="" />
                    <img src={project} alt="" />
                    <img src={Ellipse} className='absolute -z-10 -bottom-3 md:left-48' alt="" />
                </div>
            </div>

            <div className="w-full lg:w-1/2">
                <img src={keyboard} className='absolute top-15 left-[50%] lg:left-[840px]' alt="keyboad" />
                <form className='flex flex-col gap-6' action="">
                    <div className='grid lg:grid-cols-2 gap-6'>
                        <div className='flex flex-col gap-2.5'>
                            <label htmlFor="name" >{t("yourName")}</label>
                            <input type="text" id='name' placeholder={t("name")} />
                        </div>
                        <div className='flex flex-col gap-2.5'>
                            <label htmlFor="email" >{t("yourEmail")}</label>
                            <input type="email" id='email' placeholder={t("email")} />
                        </div>
                    </div>
                    <div className='flex flex-col gap-2.5'>
                        <label htmlFor="message" >{t("yourMessage")}</label>
                        <textarea name="message" placeholder={t("message")} id="message" className='h-72'></textarea>
                    </div>

                    <ButtonComp
                        title={t("sendMessage")}
                        icon={<FiSend />}
                        className="bg-secondary self-start"
                    />
                    <img src={mail} className='absolute max-lg:bottom-20 max-lg:right-20 lg:bottom-[20%] lg:left-[85%]' alt="keyboad" />
                </form>
            </div>
        </section>
    )
}

export default NewProject