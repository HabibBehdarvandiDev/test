"use client";

import { motion } from "framer-motion";
import CounselForm from "@/components/forms/counsel-form";
import { Card, CardContent } from "../card";

export default function CounselSection() {
    return (
        <section className="container mx-auto flex flex-col gap-6 items-center justify-start overflow-hidden">
            {/* Header */}
            <motion.div
                className="flex flex-col items-center justify-between text-center gap-4 p-3"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true }}
            >
                <motion.h2
                    className="text-2xl font-semibold text-foreground"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                >
                    فرم دریافت مشاوره
                </motion.h2>

                <motion.p
                    className="text-base text-foreground max-w-2xl"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                >
                    برای ارتقای بیزینس خود به دنبال فرصتی ناب هستید؟ فرم زیر را
                    تکمیل کنید تا مشاوران ما به صورت کاملاً رایگان شمارا
                    راهنمایی کنند.
                </motion.p>
            </motion.div>

            {/* Form Card */}
            <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
                viewport={{ once: true }}
                className="w-full flex justify-center"
            >
                <Card className="w-full max-w-7xl">
                    <CardContent>
                        <CounselForm />
                    </CardContent>
                </Card>
            </motion.div>
        </section>
    );
}
