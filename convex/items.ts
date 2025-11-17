import {mutation, query} from "../convex/_generated/server"
import {v} from "convex/values"

const addItem = mutation({
    args: {
        name: v.string(),
        count: v.number(),
        price: v.optional(v.number())
    },
    handler: async (ctx, {name, count, price}) => {
        const itemId = await ctx.db.insert("items", {
            name,
            count,
            price,
            categoryId: [],
            sectionId: undefined
        })
        return itemId
    }
})

const deleteItem = mutation({
    args: {
        itemId: v.id("items")
    },
    handler: async (ctx, {itemId}) => {
        await ctx.db.delete(itemId )
    }
})

const getAllItems =  query({
    handler: async (ctx) => {
        const allItems = await ctx.db.query("items").collect()
        return allItems
    }
})  

const updateItem = mutation({
    args: {
        itemId: v.id("items"),
        name: v.string(),
        count: v.number(),
        price: v.optional(v.number()),

    },
    handler: async (ctx, {itemId, name, count, price}) => {
        await ctx.db.patch(itemId, {
            name,
            count,
            price
        })
    }
})

export { addItem, deleteItem, getAllItems, updateItem }

const assignItemToSection = mutation({
    args: {
        itemId: v.id("items"),
        sectionId: v.id("sections")
    },
    handler: async (ctx, {itemId, sectionId}) => {
        await ctx.db.patch(itemId, {
            sectionId
        })
    }
})

const removeItemFromSection = mutation({
    args: {
        itemId: v.id("items")
    },
    handler: async (ctx, {itemId}) => {
        await ctx.db.patch(itemId, {
            sectionId: undefined
        })
    }
})

export { assignItemToSection, removeItemFromSection }


const addCategoryToItem = mutation({
    args: {
        itemId: v.id("items"),
        categoryId: v.id("categories")
    },
    handler: async (ctx, {itemId, categoryId}) => {
        const item = await ctx.db.get(itemId)
        if (!item) {
            throw new Error("Item not found")
        }
        const updatedCategoryIds = Array.from(new Set([...item.categoryId, categoryId]))
        await ctx.db.patch(itemId, {
            categoryId: updatedCategoryIds
        })
    }
})

const removeCategoryFromItem = mutation({
    args: {
        itemId: v.id("items"),
        categoryId: v.id("categories")
    },
    handler: async (ctx, {itemId, categoryId}) => {
        const item = await ctx.db.get(itemId)
        if (!item) {
            throw new Error("Item not found")
        }
        const updatedCategoryIds = item.categoryId.filter(id => id.toString() !== categoryId.toString())
        await ctx.db.patch(itemId, {
            categoryId: updatedCategoryIds
        })
    }
})  

export { addCategoryToItem, removeCategoryFromItem }