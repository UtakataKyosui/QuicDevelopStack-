import { defineSchema,defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    items: defineTable({
        name: v.string(),
        count: v.number(),
        price: v.optional(v.number()),
        categoryId: v.array(v.id("categories")),
        sectionId: v.optional(v.id("sections"))
    }),
    sections: defineTable({
        title: v.string()
    }),
    categories: defineTable({
        name: v.string(),
        description: v.optional(v.string()),
    }),
    clothes: defineTable({
        size: v.string(),
        color: v.string(),
        itemId: v.id("items")
    })
})