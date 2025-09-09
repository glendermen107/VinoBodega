import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { wineCellars } from '@/lib/data';
import { ProductCard } from '@/app/catalogo/product-card';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const featuredProducts = wineCellars.slice(0, 3);

  return (
    <div className="flex flex-col">
      <section className="relative w-full py-20 md:py-32 lg:py-40 bg-card">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                  VinoBodega: The Art of Preservation
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  Discover our exclusive collection of wine cellars, designed to protect and enhance your finest selections. Elegance, technology, and tradition in perfect harmony.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg">
                  <Link href="/catalogo">
                    Explore Catalog
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            <Image
              src="https://picsum.photos/1200/800"
              alt="Hero Wine Cellar"
              width={1200}
              height={800}
              data-ai-hint="wine cellar"
              className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square"
            />
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Featured Products</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Explore our handpicked selection of top-rated wine cellars, combining state-of-the-art technology with timeless design.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 sm:grid-cols-2 lg:max-w-none lg:grid-cols-3 lg:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
           <div className="flex justify-center">
              <Button asChild variant="secondary">
                <Link href="/catalogo">
                  View All Products
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
        </div>
      </section>

       <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
        <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
          <div className="space-y-3">
            <h2 className="text-3xl font-headline font-bold tracking-tighter md:text-4xl/tight">
              Crafted for the Connoisseur
            </h2>
            <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Our commitment to quality ensures every bottle is stored in its ideal environment. Experience the peace of mind that comes with a VinoBodega cellar.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
