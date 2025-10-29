"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Button } from "../button";
import MarketingImage from "@/assets/images/marketing.svg";
import Image from "next/image";


const textParent: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const textChild: Variants = {
    hidden: { opacity: 0, x: 60 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: "easeOut" as never },
    },
};

const buttonVariant: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: "easeOut" as never,
            delay: 0.4,
        },
    },
};

export default function HeroSection() {
    return (
        <section className="flex flex-col-reverse lg:flex-row justify-between items-center gap-10 p-5 mt-12 container mx-auto overflow-hidden">
            <motion.div
                variants={textParent}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="flex flex-col items-start justify-center gap-4 max-w-xl text-center lg:text-right"
            >
                <motion.h1
                    variants={textChild}
                    className="text-3xl lg:text-4xl font-bold text-foreground"
                >
                    کمپین‌های بازاریابی و تبلیغاتی
                </motion.h1>

                <motion.p
                    variants={textChild}
                    className="text-muted-foreground text-lg"
                >
                    آیا به دنبال راهی مطمئن برای دیده شدن برندتان هستید؟ مشاوره
                    رایگان ما به شما کمک می‌کند تا مسیر موفقیت را پیدا کنید.
                    همین حالا قدم اول را بردارید!
                </motion.p>

                <motion.p
                    variants={textChild}
                    className="text-muted-foreground text-lg"
                >
                    جهت دریافت مشاوره رایگان با شماره‌ی زیر تماس بگیرید
                </motion.p>

                <motion.div variants={buttonVariant} className="w-full">
                    <Button className="px-7 py-5 mx-auto lg:mx-0">
                        دریافت مشاوره
                    </Button>
                </motion.div>
            </motion.div>


            <div className="flex justify-center">
                <Image
                    src={MarketingImage}
                    alt="marketing_image"
                    width={700}
                    height={700}
                    className="w-full max-w-md lg:max-w-lg"
                    priority
                />
            </div>
        </section>
    );
}
