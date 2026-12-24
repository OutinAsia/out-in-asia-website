import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Contact Us: Plan Your Gay Trip to Asia | Out in Asia",
  description:
    "Ask about our gay group tours, private trips and Bali day experiences. Send Out in Asia a message and start planning your journey in Southeast Asia.",
  path: "/contact",
})

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
