import { relations } from "drizzle-orm/_relations";
import {
  pgTable,
  serial,
  varchar,
  timestamp,
  text,
  integer,
  boolean,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),

  email: varchar("email", { length: 255 })
    .notNull()
    .unique(),

  name: varchar("name", { length: 255 }),

  createdAt: timestamp("createdAt")
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updatedAt")
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const eventTypes = pgTable("EventType", {
  id: serial("id").primaryKey(),
  hostId: integer("hostId").notNull().references(()=> users.id, {onDelete: "cascade"}),
  title: text("title").notNull(),
  description: text("description"), // String ?
  durationMinutes: integer("durationMinutes").notNull(),
  isActive: boolean("isActive").default(true).notNull(),
  locationType: text("locationType").default("online").notNull(),
  locationValue: text("locationValue"), // String ?
  bufferBeforeMinutes: integer("bufferBeforeMinutes").default(0).notNull(),
  bufferAfterMinutes: integer("bufferAfterMinutes").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().$onUpdate(()=> new Date()).notNull(),

});


export const usersRelations = relations(users, ({many})=>({
  eventTypes: many(eventTypes),
}));

export const eventTypesRelations = relations(eventTypes, ({one}) =>({
  host: one(users, {
    fields: [eventTypes.hostId],
    references: [users.id],
  }),
}));