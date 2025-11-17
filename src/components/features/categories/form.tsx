"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMutation } from "convex/react";
import Form from "next/form";
import { api } from "../../../../convex/_generated/api";
import CommonForm from "@/components/common/form";

export default function CategoriesForm() {

    const addCategory = useMutation(api.categories.addCategories);

    return (
        <CommonForm
        className="container mx-auto max-w-3xl p-8 border rounded-lg border-foreground/50 mt-10"
        action={(formData) => {
            const name = formData.get("categoryName")?.toString()
            if (!name || name.length === 0) {
                return;
            }
            addCategory({ name });
        }}
        props={[
            {
                label: "カテゴリー追加フォーム",
                description: "カテゴリーの名前を入力してください",
                fields: [
                    {
                        label: "Name",
                        children: <Input type="text" name="categoryName" />
                    },
                    {
                        children: <Button>Submit</Button>
                    }
                ]
            }
        ]} />
    )
}