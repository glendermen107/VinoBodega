import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Phone, Mail, MapPin } from "lucide-react"

const faqs = [
  {
    question: "What is the warranty on your wine cellars?",
    answer: "All our wine cellars come with a 2-year comprehensive warranty covering parts and labor. The compressor unit is covered for 5 years.",
  },
  {
    question: "How do I choose the right capacity?",
    answer: "Consider your current collection and how you plan to grow it. We recommend choosing a cellar with at least 25% more capacity than your current number of bottles to allow for future acquisitions.",
  },
  {
    question: "What is the difference between single-zone and dual-zone cellars?",
    answer: "Single-zone cellars maintain one consistent temperature throughout, ideal for long-term aging of a single type of wine. Dual-zone cellars have two independently controlled temperature zones, allowing you to store different types of wine (e.g., reds and whites) at their optimal serving temperatures.",
  },
  {
    question: "How is shipping handled?",
    answer: "We offer specialized freight shipping to ensure your wine cellar arrives safely. Standard delivery is curbside, and we also offer a white-glove service that includes in-home placement and setup for an additional fee.",
  },
  {
    question: "Can I customize a wine cellar?",
    answer: "We offer customization options for our wood series cellars, including different wood types, finishes, and shelving configurations. Please contact our sales team to discuss your specific requirements.",
  },
]

export default function AyudaPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-headline font-extrabold tracking-tight text-foreground sm:text-5xl">
          Help & Support
        </h1>
        <p className="mt-4 text-xl text-muted-foreground">
          We're here to help. Find answers to common questions or get in touch with our team.
        </p>
      </div>

      <div className="mt-16">
        <h2 className="text-3xl font-headline font-bold text-center mb-8">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem value={`item-${index}`} key={index}>
              <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      <div className="mt-20">
         <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-headline font-bold">Contact Us</CardTitle>
            <CardDescription>
              Have more questions? Our team is ready to assist you.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-primary-foreground mb-4">
                  <Phone className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold">Phone</h3>
                <p className="text-muted-foreground mt-1">Our support team is available Mon-Fri, 9am-5pm EST.</p>
                <a href="tel:+1234567890" className="mt-2 text-primary hover:underline">+1 (234) 567-890</a>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-primary-foreground mb-4">
                  <Mail className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold">Email</h3>
                <p className="text-muted-foreground mt-1">Send us an email and we'll get back to you within 24 hours.</p>
                <a href="mailto:support@vinobodega.com" className="mt-2 text-primary hover:underline">support@vinobodega.com</a>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-primary-foreground mb-4">
                  <MapPin className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold">Address</h3>
                <p className="text-muted-foreground mt-1">Visit our showroom:</p>
                <p className="mt-2 text-foreground">123 Vineyard Lane, Napa, CA 94558</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
