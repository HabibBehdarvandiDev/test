"use client";

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { motion, AnimatePresence, Variants } from "framer-motion";

const faqData = [
    {
        value: "item-1",
        title: "اطلاعات محصول",
        content: [
            "محصول اصلی ما ترکیبی از تکنولوژی پیشرفته و طراحی مدرن است. ساخته شده با مواد باکیفیت، عملکرد و دوام بی‌نظیری را ارائه می‌دهد.",
            "ویژگی‌های کلیدی شامل پردازش قدرتمند و رابط کاربری شهودی است که برای مبتدیان و حرفه‌ای‌ها مناسب می‌باشد.",
        ],
    },
    {
        value: "item-2",
        title: "جزئیات حمل و نقل",
        content: [
            "ما ارسال جهانی از طریق شرکای مطمئن حمل و نقل ارائه می‌دهیم. تحویل استاندارد بین ۳ تا ۵ روز کاری طول می‌کشد، در حالی که ارسال سریع تضمین می‌کند که سفارش شما در ۱ تا ۲ روز کاری برسد.",
            "تمام سفارشات با دقت بسته‌بندی شده و کاملاً بیمه می‌شوند. می‌توانید ارسال خود را به صورت زنده از طریق پورتال ردیابی ما پیگیری کنید.",
        ],
    },
    {
        value: "item-3",
        title: "سیاست بازگشت",
        content: [
            "ما به محصولات خود با سیاست بازگشت ۳۰ روزه کامل اعتماد داریم. اگر به طور کامل راضی نیستید، می‌توانید کالا را در وضعیت اصلی خود بازگردانید.",
            "فرآیند بازگشت بدون دردسر ما شامل ارسال رایگان و بازپرداخت کامل ظرف ۴۸ ساعت پس از دریافت کالای بازگشتی می‌باشد.",
        ],
    },
];

// Motion variants for section + accordion items
const sectionVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { staggerChildren: 0.15, duration: 0.6, ease: "easeOut" },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut" },
    },
};

export default function FAQSection() {
    return (
        <motion.section
            className="flex flex-col lg:flex-row container mx-auto p-5"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }} // triggers when 30% in view
        >
            <motion.div
                className="flex flex-col items-start justify-center gap-3.5 w-full lg:w-2/5"
                variants={itemVariants}
            >
                <h2 className="text-3xl font-semibold">FAQ</h2>
                <h2 className="text-3xl font-semibold">
                    سوالات متداولی که از ما می‌پرسید
                </h2>
                <p className="text-base text-muted-foreground">
                    سوالات متداولی که ممکن است نیاز شما نیز باشند در اینجا پاسخ
                    داده شده اند:
                </p>
            </motion.div>

            <motion.div className="w-full lg:w-3/5" variants={itemVariants}>
                <Accordion
                    type="single"
                    collapsible
                    className="w-full"
                    defaultValue="item-1"
                >
                    {faqData.map((faq) => (
                        <AccordionItem key={faq.value} value={faq.value}>
                            <AccordionTrigger>{faq.title}</AccordionTrigger>
                            <AccordionContent>
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={faq.value}
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{
                                            duration: 0.4,
                                            ease: "easeInOut",
                                        }}
                                        className="flex flex-col gap-4 text-balance overflow-hidden"
                                    >
                                        {faq.content.map((paragraph, idx) => (
                                            <p key={idx}>{paragraph}</p>
                                        ))}
                                    </motion.div>
                                </AnimatePresence>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </motion.div>
        </motion.section>
    );
}
