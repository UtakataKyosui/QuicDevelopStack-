"use client";
import CommonForm from "@/components/common/form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useMutation } from "convex/react"
import { api } from "../../../../convex/_generated/api"


export default function ItemForm() {

    const addItem = useMutation(api.items.addItem)
       
    return (
        <CommonForm props={[
            {
                label: "アイテム追加フォーム",
                description: "アイテムの情報を入力してください",
                fields: [
                    {
                        label: "Name",
                        children: <Input type="text" name="name" />
                    },
                    {
                        label: "Count",
                        children: <Input type="number" name="count" />
                    },
                    {
                        label: "Price",
                        children: <Input type="number" name="price" />
                    },
                    {
                        children: <Button>Submit</Button>
                    }
                ]
            }
        ]} action={(formData) => {
            const name = formData.get("name")?.toString() ?? "";
            const count = Number(formData.get("count"));
            const price = formData.get("price") ? Number(formData.get("price")) : undefined;
            addItem({ name, count, price });
        }} className="w-full container mx-auto px-30 mt-10 flex justify-center items-center"/>
    )
}