import React from 'react'
import recentWorks from '@/assets/recentWorks.png'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import RecentWorksCard from '@/component/Cards/RecentWorksCard'
import recentWork1 from '@/assets/recentWork1.png'
import recentWork2 from '@/assets/recentWork2.png'
import recentWork3 from '@/assets/recentWork3.png'
import { useTranslation } from 'react-i18next'
function RecentWorks() {
    const { t } = useTranslation();
    const tabs = ["all", "ui", "ux", "webDesign"]
    
    return (
        <section
            className={`px-12 md:px-29 py-64 bg-primary relative z-2000`}
            style={{ backgroundImage: `url(${recentWorks})` }}
        >
            <h3 className='mb-4'>
                {t("myRecent")}
                <span> {t("works")}</span>
            </h3>
            <Tabs className='flex flex-col max-md:gap-y-20' defaultValue={t("all")}>
                <TabsList className="flex flex-wrap gap-4 justify-start rtl:flex-row-reverse bg-transparent! mb-12">
                    {tabs.map((value, i) => (
                        <TabsTrigger
                            key={i}
                            className="tabs"
                            value={t(value)}
                        >
                            {t(value)}
                        </TabsTrigger>
                    ))}
                </TabsList>
                <TabsContent className="grid md:grid-cols-2 lg:grid-cols-3 gap-12" value={t("all")}>
                    <RecentWorksCard image={recentWork1} />
                    <RecentWorksCard image={recentWork2} />
                    <RecentWorksCard image={recentWork3} />
                </TabsContent>
                <TabsContent className="grid md:grid-cols-2 lg:grid-cols-3 gap-12" value={t("ui")}>
                    <RecentWorksCard image={recentWork1} />
                    <RecentWorksCard image={recentWork2} />
                    <RecentWorksCard image={recentWork3} />
                </TabsContent>
                <TabsContent value={t("ux")}>Change your password here.</TabsContent>
            </Tabs>
        </section>
    )
}

export default RecentWorks