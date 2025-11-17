"use client";
import { Item, ItemActions, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { Button } from "@/components/ui/button";
import Form from "next/form";
import { Select,SelectContent,SelectGroup,SelectItem,SelectTrigger, SelectValue} from "@/components/ui/select";
import { SelectLabel } from "@radix-ui/react-select";

export default function ItemView() {

    const items = useQuery(api.items.getAllItems);
    const categoryById = useMutation(api.categories.getCategoryById);
    const categories = useQuery(api.categories.getAllCategories);
    const addCategory = useMutation(api.items.addCategoryToItem);
    
    return (
        <div className="flex flex-col gap-6 mt-5 p-10">
            {items?.map((item) => {
                return (
                    <Item   
                        variant="outline"   
                        key={item._id}
                    >
                        <ItemContent>
                            <ItemTitle>
                                {item.name}
                            </ItemTitle>
                            <ItemDescription>
                                Count: {item.count}<br/>
                                {item.price !== undefined && `Price: $${item.price}`}
                            </ItemDescription>
                        </ItemContent>
                        <ItemActions>
                            <Select>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select category"/>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectLabel>
                                            Categories
                                        </SelectLabel>
                                        {categories?.map((categories) => {
                                            return (
                                                <SelectItem 
                                                    key={categories._id.toString()} 
                                                    value={categories._id.toString()}
                                                    onSelect={() => {
                                                        addCategory({ itemId: item._id, categoryId: categories._id });
                                                    }}
                                                >
                                                    {categories.name}
                                                </SelectItem>
                                            )
                                        })}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </ItemActions>
                    </Item>
                )
            })}
        </div>
    )
}