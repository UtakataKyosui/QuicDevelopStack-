import {mutation} from "../convex/_generated/server"
import {v} from "convex/values"

export const addSection = mutation({
    args: {
        title: v.string()
    },
    handler: async (ctx, {title}) => {
        const sectionId = await ctx.db.insert("sections", {
            title
        })
        return sectionId
    }
})

export const deleteSection = mutation({
    args: {
        sectionId: v.id("sections")
    },
    handler: async (ctx, {sectionId}) => {
        await ctx.db.delete(sectionId)
    }
})

export const getAllSections = mutation({
    handler: async (ctx) => {
        const allSections = await ctx.db.query("sections").collect()
        return allSections
    }
})  

export const updateSection = mutation({
    args: {
        sectionId: v.id("sections"),
        title: v.string()
    },
    handler: async (ctx, {sectionId, title}) => {
        await ctx.db.patch(sectionId, {
            title
        })
    }
})

export const clearSections = mutation({
    handler: async (ctx) => {
        const allSections = await ctx.db.query("sections").collect()
        for (const section of allSections) {
            await ctx.db.delete(section._id)
        }
    }
})  