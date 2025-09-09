import Image from "next/image";
import { Leaf, Eye, Gem } from "lucide-react";

export default function NosotrosPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-headline font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Our Passion for Wine
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
            At VinoBodega, we believe that every bottle of wine tells a story. Our mission is to provide the perfect home for those stories to mature.
          </p>
        </div>

        <div className="mt-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-headline font-bold text-foreground">
                Our Story
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Founded by a group of passionate oenophiles, VinoBodega was born from a simple desire: to create wine storage that is as beautiful as it is functional. We were tired of compromising between technology and aesthetics. So, we set out to design and build wine cellars that we would be proud to have in our own homes.
              </p>
              <p className="mt-4 text-lg text-muted-foreground">
                Today, we combine cutting-edge cooling technology with artisanal craftsmanship to offer a collection that honors the tradition of winemaking while embracing modern innovation.
              </p>
            </div>
            <div className="aspect-square relative">
                <Image
                    src="https://picsum.photos/800/800?random=10"
                    alt="Craftsmanship"
                    fill
                    className="object-cover rounded-lg shadow-lg"
                    data-ai-hint="wine making"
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
                Our Mission
              </h3>
              <p className="mt-2 text-base text-muted-foreground">
                To preserve the integrity and enhance the potential of every wine collection by providing superior storage solutions with exceptional design and service.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-primary-foreground">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-2xl font-headline font-medium text-foreground">
                Our Vision
              </h3>
              <p className="mt-2 text-base text-muted-foreground">
                To be the most trusted and admired brand in wine preservation, known for our commitment to quality, innovation, and the celebration of wine culture worldwide.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-primary-foreground">
                <Gem className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-2xl font-headline font-medium text-foreground">
                Our Values
              </h3>
              <p className="mt-2 text-base text-muted-foreground">
                <strong>Quality:</strong> Uncompromising standards in every detail. <br />
                <strong>Passion:</strong> A deep love for wine that inspires all we do. <br/>
                <strong>Innovation:</strong> Continuously advancing the art of preservation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
