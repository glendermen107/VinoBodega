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
    question: "¿Cuál es la garantía de sus bodegas de vino?",
    answer: "Todas nuestras bodegas de vino vienen con una garantía completa de 2 años que cubre piezas y mano de obra. La unidad del compresor está cubierta por 5 años.",
  },
  {
    question: "¿Cómo elijo la capacidad adecuada?",
    answer: "Considere su colección actual y cómo planea hacerla crecer. Recomendamos elegir una bodega con al menos un 25% más de capacidad que su número actual de botellas para permitir futuras adquisiciones.",
  },
  {
    question: "¿Cuál es la diferencia entre las bodegas de una y dos zonas?",
    answer: "Las bodegas de una zona mantienen una temperatura constante en todo momento, ideal para el envejecimiento a largo plazo de un solo tipo de vino. Las bodegas de dos zonas tienen dos zonas de temperatura controladas de forma independiente, lo que le permite almacenar diferentes tipos de vino (por ejemplo, tintos y blancos) a sus temperaturas óptimas de servicio.",
  },
  {
    question: "¿Cómo se gestiona el envío?",
    answer: "Ofrecemos envío de carga especializado para garantizar que su bodega de vino llegue de forma segura. La entrega estándar es en la acera, y también ofrecemos un servicio de guante blanco que incluye la colocación y configuración en el hogar por una tarifa adicional.",
  },
  {
    question: "¿Puedo personalizar una bodega de vino?",
    answer: "Ofrecemos opciones de personalización para nuestras bodegas de la serie de madera, incluyendo diferentes tipos de madera, acabados y configuraciones de estanterías. Póngase en contacto con nuestro equipo de ventas para discutir sus requisitos específicos.",
  },
]

export default function AyudaPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-headline font-extrabold tracking-tight text-foreground sm:text-5xl">
          Ayuda y Soporte
        </h1>
        <p className="mt-4 text-xl text-muted-foreground">
          Estamos aquí para ayudar. Encuentre respuestas a preguntas comunes o póngase en contacto con nuestro equipo.
        </p>
      </div>

      <div className="mt-16">
        <h2 className="text-3xl font-headline font-bold text-center mb-8">Preguntas Frecuentes</h2>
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
            <CardTitle className="text-3xl font-headline font-bold">Contáctenos</CardTitle>
            <CardDescription>
              ¿Tiene más preguntas? Nuestro equipo está listo para ayudarle.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-primary-foreground mb-4">
                  <Phone className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold">Teléfono</h3>
                <p className="text-muted-foreground mt-1">Nuestro equipo de soporte está disponible de lunes a viernes, de 9am a 5pm EST.</p>
                <a href="tel:+1234567890" className="mt-2 text-primary hover:underline">+1 (234) 567-890</a>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-primary-foreground mb-4">
                  <Mail className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold">Correo Electrónico</h3>
                <p className="text-muted-foreground mt-1">Envíenos un correo electrónico y le responderemos en 24 horas.</p>
                <a href="mailto:support@vinobodega.com" className="mt-2 text-primary hover:underline">soporte@vinobodega.com</a>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-primary-foreground mb-4">
                  <MapPin className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold">Dirección</h3>
                <p className="text-muted-foreground mt-1">Visite nuestra sala de exposición:</p>
                <p className="mt-2 text-foreground">123 Vineyard Lane, Napa, CA 94558</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
