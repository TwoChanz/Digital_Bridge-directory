/** Shared site constants. */
export const SITE_NAME = "Constructive Blueprint"
export const SITE_URL = "https://www.constructiveblueprint.com"

/**
 * Public contact address. Set NEXT_PUBLIC_CONTACT_EMAIL in the Vercel project
 * settings (and .env.local for local work). Pages hide the mail link when it is empty.
 */
export const CONTACT_EMAIL: string = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? ""
