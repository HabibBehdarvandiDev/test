import { z } from "zod";

export const allowedServices = [
    "خدمات سئو",
    "طراحی وب سایت",
    "اتوماسیون و بازاریابی",
    "کمپین های بازاریابی و تبلیغاتی",
    "خدمات تولید محتوا",
] as const;

const iranPhoneRegex = /^(\+98|0)?9\d{9}$/;

export const CounselSchema = z.object({
    name: z
        .string({ error: "وارد کردن نام الزامی است." })
        .min(2, "نام باید حداقل ۲ حرف باشد."),
    email: z
        .string({ error: "ایمیل الزامی است." })
        .email("فرمت ایمیل معتبر نیست."),
    phone: z
        .string({ error: "شماره موبایل الزامی است." })
        .regex(iranPhoneRegex, "شماره موبایل معتبر نیست."),
    services: z
        .array(z.enum(allowedServices))
        .nonempty("حداقل یکی از خدمات باید انتخاب شود."),
    description: z
        .string({ error: "توضیحات الزامی است." })
        .min(10, "توضیحات باید حداقل ۱۰ کاراکتر باشد."),
});

export type CounselFormData = z.infer<typeof CounselSchema>;
