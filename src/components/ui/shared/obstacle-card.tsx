import { ObstaclesType } from "@/config/obstacles";
import React from "react";
import { Card, CardContent } from "../card";

export default function ObstacleCard({
    id,
    icon,
    title,
    desc: description,
}: ObstaclesType) {
    return (
        <Card className="border-border shadow-none max-w-lg min-h-[250px]">
            <CardContent className="flex flex-col space-y-6 text-center">
                <div className="w-12 h-12 rounded-full border-border text-primary flex flex-col items-center justify-center mx-auto">
                    {icon}
                </div>
                <div className="flex flex-col items-start justify-center gap-3">
                    <h4 className="text-xl font-semibold self-center">{title}</h4>
                    <p className="text-muted-foreground text-base">
                        {description}
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}
