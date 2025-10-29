"use client";
import { Obstacles } from "@/config/obstacles";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Button } from "../button";
import ObstacleCard from "../shared/obstacle-card";

export default function ObstaclesSection() {
    return (
        <section className="flex flex-col p-5 mt-12 w-full relative min-h-[300px]">
            <div className="w-full h-[70%] bg-linear-to-b from-[#43217C] to-primary absolute top-0 right-0 z-0" />
            <div className="z-10 text-center mb-8">
                <h2 className="text-2xl text-white font-semibold">
                    موانع رایج در دریافت خدمات تولید محتوا برای کسب‌وکارها
                </h2>
            </div>

            <motion.div
                className="relative w-full z-10 container mx-auto"
                initial={{ opacity: 0, scale: 0.8, y: 40 }}
                whileInView={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    transition: {
                        duration: 0.7,
                        ease: [0.25, 0.1, 0.25, 1],
                    },
                }}
                viewport={{ once: true, amount: 0.3 }}
            >
                <Swiper
                    modules={[Navigation, Autoplay]}
                    spaceBetween={24}
                    slidesPerView={1}
                    navigation={{
                        nextEl: ".swiper-button-next-custom",
                        prevEl: ".swiper-button-prev-custom",
                    }}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    breakpoints={{
                        640: { slidesPerView: 2 },
                        1200: { slidesPerView: 4 },
                    }}
                    className="pb-12! flex gap-5"
                >
                    {Obstacles.map((obstacle) => (
                        <SwiperSlide key={obstacle.id}>
                            <ObstacleCard {...obstacle} />
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Custom Navigation Buttons */}
                <Button
                    size={"icon-lg"}
                    variant={"outline"}
                    className="swiper-button-prev-custom absolute -left-5 top-1/2 -translate-y-1/2 z-20 hidden lg:flex"
                    aria-label="Previous slide"
                >
                    <ChevronLeft className="w-6 h-6 text-gray-900" />
                </Button>
                <Button
                    size={"icon-lg"}
                    variant={"outline"}
                    className="swiper-button-next-custom absolute -right-5 top-1/2 -translate-y-1/2 z-20 hidden lg:flex"
                    aria-label="Next slide"
                >
                    <ChevronRight className="w-6 h-6 text-gray-900" />
                </Button>
            </motion.div>
        </section>
    );
}
