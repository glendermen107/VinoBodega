import Image from "next/image";
import { Leaf, Eye, Gem } from "lucide-react";

export default function NosotrosPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-headline font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Nuestra Pasión por el Vino
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
            En VinoBodega, creemos que cada botella de vino cuenta una historia. Nuestra misión es proporcionar el hogar perfecto para que esas historias maduren.
          </p>
        </div>

        <div className="mt-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-headline font-bold text-foreground">
                Nuestra Historia
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Fundada por un grupo de enófilos apasionados, VinoBodega nació de un simple deseo: crear un almacenamiento de vino que sea tan hermoso como funcional. Estábamos cansados de comprometer la tecnología por la estética. Así que nos propusimos diseñar y construir bodegas de vino que estuviéramos orgullosos de tener en nuestros propios hogares.
              </p>
              <p className="mt-4 text-lg text-muted-foreground">
                Hoy, combinamos tecnología de enfriamiento de vanguardia con artesanía para ofrecer una colección que honra la tradición de la vinificación mientras abraza la innovación moderna.
              </p>
            </div>
            <div className="aspect-square relative">
                <Image
                    src="https://picsum.photos/800/800?random=10"
                    alt="Artesanía"
                    fill
                    className="object-cover rounded-lg shadow-lg dark:shadow-gray-700"
                    data-ai-hint="elaboración de vino"
                />
            </div>
          </div>
        </div>

        <div className="mt-24">
          <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-3 lg:gap-x-8">
            <div className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-primary-foreground">
                <Leaf className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-2xl font-headline font-medium text-foreground">
                Nuestra Misión
              </h3>
              <p className="mt-2 text-base text-muted-foreground">
                Preservar la integridad y mejorar el potencial de cada colección de vinos proporcionando soluciones de almacenamiento superiores con un diseño y servicio excepcionales.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-primary-foreground">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-2xl font-headline font-medium text-foreground">
                Nuestra Visión
              </h3>
              <p className="mt-2 text-base text-muted-foreground">
                Ser la marca más confiable y admirada en la preservación del vino, conocida por nuestro compromiso con la calidad, la innovación y la celebración de la cultura del vino en todo el mundo.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-primary-foreground">
                <Gem className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-2xl font-headline font-medium text-foreground">
                Nuestros Valores
              </h3>
              <p className="mt-2 text-base text-muted-foreground">
                <strong>Calidad:</strong> Estándares inflexibles en cada detalle. <br />
                <strong>Pasión:</strong> Un profundo amor por el vino que inspira todo lo que hacemos. <br/>
                <strong>Innovación:</strong> Avanzando continuamente en el arte de la preservación.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
