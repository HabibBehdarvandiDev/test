import CounselForm from "@/components/forms/counsel-form";
import { Card, CardContent } from "../card";

export default function CounselSection() {
    return (
        <section className="container mx-auto p-5 flex flex-col gap-6 items-center justify-start">
            <div className="flex flex-col items-center justify-between text-center gap-4">
                <h2 className="text-2xl font-semibold text-foreground">
                    فرم دریافت مشاوره
                </h2>
                <p className="text-base text-foreground">
                    برای ارتقای بیزینس خود به دنبال فرصتی ناب هستید؟ فرم زیر را
                    تکمیل کنید تا مشاوران ما به صورت کاملان رایگان شمارا
                    راهنمایی کنند.
                </p>
            </div>

            <Card className="w-full max-w-7xl">
                <CardContent className="">
                    <CounselForm />
                </CardContent>
            </Card>
        </section>
    );
}
