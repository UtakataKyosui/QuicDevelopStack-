import {mutation} from "../convex/_generated/server"
import {v} from "convex/values"

export const addClothes = mutation({
    args: {
        size: v.string(),
        color: v.string(),
        itemId: v.id("items")
    },
    handler: async (ctx, {size, color, itemId}) => {
            const clothesId = await ctx.db.insert("clothes", {
                size,
                color,
                itemId
        })
        return clothesId
    }
})

export const deleteClothes = mutation({
    args: {
        clothesId: v.id("clothes")
    },
    handler: async (ctx, {clothesId}) => {
        await ctx.db.delete(clothesId)
    }
})

export const getAllClothes = mutation({
    handler: async (ctx) => {
        const allClothes = await ctx.db.query("clothes").collect()
        return allClothes
    }
})  

export const updateClothes = mutation({
    args: {
        clothesId: v.id("clothes"),
        size: v.string(),
        color: v.string(),
        itemId: v.id("items")
    },
    handler: async (ctx, {clothesId, size, color, itemId}) => {
        await ctx.db.patch(clothesId, {
            size,
            color,
            itemId
        })
    }
})

export const clearClothes = mutation({
    handler: async (ctx) => {
        const allClothes = await ctx.db.query("clothes").collect()
        for (const clothes of allClothes) {
            await ctx.db.delete(clothes._id)
        }
    }
})  