"use client";

import {
    allowedServices,
    CounselFormData,
    CounselSchema,
} from "@/schemas/forms/counsel-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Mail, PhoneCall, UserIcon } from "lucide-react";
import { Button } from "../ui/button";
import { Field, FieldGroup, FieldLabel, FieldSet } from "../ui/field";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "../ui/form";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from "../ui/input-group";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { toast } from "sonner";

export default function CounselForm() {
    const form = useForm<z.infer<typeof CounselSchema>>({
        resolver: zodResolver(CounselSchema),
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            services: [],
            description: "",
        },
    });

    const onSubmit = async (formData: CounselFormData) => {
        console.log("فرم ارسال شد:", formData);
        toast.success("فرم ارسال شد.");
        await new Promise((r) => setTimeout(r, 2000));
    };

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-8 w-full"
            >
                <FieldSet>
                    <FieldGroup>
                        <Field
                            orientation="horizontal"
                            className="flex flex-col sm:flex-row gap-4"
                        >
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem className="flex-1 w-full">
                                        <FieldLabel htmlFor="name">
                                            نام و نام خانوادگی
                                        </FieldLabel>
                                        <FormControl>
                                            <InputGroup>
                                                <InputGroupInput
                                                    id="name"
                                                    placeholder="نام و نام خانوادگی"
                                                    {...field}
                                                />
                                                <InputGroupAddon align="inline-start">
                                                    <UserIcon size={16} />
                                                </InputGroupAddon>
                                            </InputGroup>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem className="flex-1 w-full">
                                        <FieldLabel htmlFor="email">
                                            ایمیل
                                        </FieldLabel>
                                        <FormControl>
                                            <InputGroup>
                                                <InputGroupInput
                                                    id="email"
                                                    placeholder="ایمیل"
                                                    {...field}
                                                />
                                                <InputGroupAddon align="inline-start">
                                                    <Mail size={16} />
                                                </InputGroupAddon>
                                            </InputGroup>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="phone"
                                render={({ field }) => (
                                    <FormItem className="flex-1 w-full">
                                        <FieldLabel htmlFor="phone">
                                            شماره تماس
                                        </FieldLabel>
                                        <FormControl>
                                            <InputGroup>
                                                <InputGroupAddon align="inline-start">
                                                    <PhoneCall size={16} />
                                                </InputGroupAddon>
                                                <InputGroupInput
                                                    id="phone"
                                                    placeholder="شماره تماس"
                                                    {...field}
                                                />
                                            </InputGroup>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </Field>
                    </FieldGroup>

                    <FieldGroup>
                        <Field orientation="vertical">
                            <FieldLabel>خدمات مورد نظر</FieldLabel>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 mt-3">
                                {allowedServices.map((service) => (
                                    <FormField
                                        key={service}
                                        control={form.control}
                                        name="services"
                                        render={({ field }) => {
                                            const isChecked =
                                                field.value?.includes(service);

                                            return (
                                                <FormItem className="flex-1">
                                                    <FormControl>
                                                        <Label
                                                            className={`flex items-center gap-3 rounded-lg border border-border p-3 cursor-pointer transition
                                                            has-aria-checked:border-primary
                                                            has-aria-checked:bg-primary/10
                                                        `}
                                                        >
                                                            <Checkbox
                                                                checked={
                                                                    isChecked
                                                                }
                                                                onCheckedChange={(
                                                                    checked
                                                                ) => {
                                                                    const updated =
                                                                        checked
                                                                            ? [
                                                                                  ...field.value,
                                                                                  service,
                                                                              ]
                                                                            : field.value.filter(
                                                                                  (
                                                                                      v: string
                                                                                  ) =>
                                                                                      v !==
                                                                                      service
                                                                              );
                                                                    field.onChange(
                                                                        updated
                                                                    );
                                                                }}
                                                            />
                                                            <span className="text-sm font-medium leading-none">
                                                                {service}
                                                            </span>
                                                        </Label>
                                                    </FormControl>
                                                </FormItem>
                                            );
                                        }}
                                    />
                                ))}
                            </div>
                            <FormMessage />
                        </Field>
                    </FieldGroup>

                    <FieldGroup>
                        <Field orientation="horizontal">
                            <FormField
                                control={form.control}
                                name="description"
                                render={({ field }) => (
                                    <FormItem className="w-full">
                                        <FieldLabel htmlFor="description">
                                            در مورد درخواست خود برای ما بنویسید.
                                        </FieldLabel>
                                        <FormControl>
                                            <Textarea
                                                id="description"
                                                placeholder="توضیحات"
                                                className="min-h-[120px]"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </Field>
                    </FieldGroup>
                </FieldSet>

                <div className="w-full flex items-center justify-center">
                    <Button
                        type="submit"
                        disabled={form.formState.isSubmitting}
                        className="w-full sm:w-auto"
                    >
                        {form.formState.isSubmitting
                            ? "در حال ارسال..."
                            : "ثبت درخواست"}
                    </Button>
                </div>
            </form>
        </Form>
    );
}
