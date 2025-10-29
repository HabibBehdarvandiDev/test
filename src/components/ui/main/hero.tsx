import React from "react";
import { Button } from "../button";
import MarketingImage from "@/assets/images/marketing.svg";
import Image from "next/image";

export default function HeroSection() {
    return (
        <section className="flex flex-col-reverse lg:flex-row justify-between align-middle items-center p-5 mt-12  container mx-auto">
            <div className="flex flex-col items-start justify-center gap-4 max-w-xl ">
                <h1 className="text-3xl font-bold self-center lg:self-auto">
                    کمپین‌های بازاریابی و تبلیغاتی
                </h1>
                <p className="text-muted-foreground text-lg self-center lg:self-auto">
                    آیا به دنبال راهی مطمئن برای دیده شدن برندتان هستید؟ مشاوره
                    رایگان ما به شما کمک می‌کند تا مسیر موفقیت را پیدا کنید.
                    همین حالا قدم اول را بردارید!
                </p>
                <p className="text-muted-foreground text-lg self-center lg:self-auto">
                    جهت دریافت مشاوره رایگان با شماره‌ی زیر تماس بگیرید
                </p>
                <Button className="px-7 py-5 self-center lg:self-auto">
                    دریافت مشاوره
                </Button>
            </div>
            <Image
                src={MarketingImage}
                alt="marketing_image"
                width={800}
                height={800}
            />
        </section>
    );
}
