import {mutation, query} from "../convex/_generated/server"
import {v} from "convex/values"

export const addCategories = mutation({
    args: {
        name: v.string(),
        description: v.optional(v.string())
    },
    handler: async (ctx, {name, description}) => {
            const categoryId = await ctx.db.insert("categories", {
                name,
                description: description
        })
        return categoryId
    }
})

export const deleteCategories = mutation({
    args: {
        categoryId: v.id("categories")
    },
    handler: async (ctx, {categoryId}) => {
        await ctx.db.delete(categoryId)
    }
})

export const getCategoryById = mutation({
    args: {
        categoryId: v.id("categories")
    },
    handler: async (ctx, {categoryId}) => {
        const category = await ctx.db.get(categoryId)
        return category
    }
})

export const getAllCategories = query({
    handler: async (ctx) => {
        const allCategories = await ctx.db.query("categories").collect()
        return allCategories
    }
})  

export const updateCategory = mutation({
    args: {
        categoryId: v.id("categories"),
        name: v.string(),
        description: v.optional(v.string())
    },
    handler: async (ctx, {categoryId, name, description}) => {
        await ctx.db.patch(categoryId, {
            name,
            description
        })
    }
})

export const clearCategories = mutation({
    handler: async (ctx) => {
        const allCategories = await ctx.db.query("categories").collect()
        for (const category of allCategories) {
            await ctx.db.delete(category._id)
        }
    }
})  