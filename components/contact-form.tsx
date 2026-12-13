"use client"

import { useState } from "react"
import { CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function ContactForm() {
  const [sent, setSent] = useState(false)

  if (sent) {
    return (
      <Card className="shadow-sm">
        <CardContent className="flex items-center gap-3" role="status">
          <CheckCircle2 className="size-5 text-success" aria-hidden="true" />
          Thanks! Your message has been noted. (Preview only, nothing was sent.)
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="shadow-sm">
      <CardContent>
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault()
            setSent(true)
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="contact-name">Name</Label>
              <Input id="contact-name" name="name" required autoComplete="name" className="h-10" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="contact-email">Email</Label>
              <Input id="contact-email" name="email" type="email" required autoComplete="email" className="h-10" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="contact-message">Message</Label>
            <Textarea id="contact-message" name="message" rows={5} required minLength={10} />
          </div>
          <Button type="submit" size="lg" className="h-10 self-start">
            Send message
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
