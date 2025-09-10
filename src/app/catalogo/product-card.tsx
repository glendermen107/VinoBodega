"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { generateDescriptionAction } from './actions';
import type { WineCellar } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Bot, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function ProductCard({ product }: { product: WineCellar }) {
  const [description, setDescription] = useState(product.description);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const handleGenerateDescription = async () => {
    setIsGenerating(true);
    try {
      const result = await generateDescriptionAction({
        name: product.name,
        capacity: `${product.capacity} bottles`,
        material: product.material,
        color: product.color,
        features: product.features.join(', '),
      });
      if (result.description) {
        setDescription(result.description);
        toast({
          title: "Descripción Generada",
          description: "Se ha creado una nueva descripción de producto.",
        });
      }
    } catch (error) {
      console.error('No se pudo generar la descripción:', error);
       toast({
        variant: "destructive",
        title: "Falló la Generación",
        description: "No se pudo generar una nueva descripción.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger asChild>
        <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer">
          <CardHeader className="p-0">
            <div className="aspect-[4/5] relative">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                data-ai-hint="bodega de vino"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
          </CardHeader>
          <CardContent className="flex-grow p-4">
            <CardTitle className="font-headline text-xl mb-1">{product.name}</CardTitle>
            <p className="font-bold text-primary text-lg mb-2">${product.price.toFixed(2)}</p>
            <CardDescription className="line-clamp-3">{description}</CardDescription>
          </CardContent>
          <CardFooter className="p-4 pt-0 mt-auto">
             <Button variant="secondary" className="w-full" onClick={(e) => { e.stopPropagation(); setIsDialogOpen(true); }}>
              Ver detalles
            </Button>
          </CardFooter>
        </Card>
      </DialogTrigger>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">{product.name}</DialogTitle>
          <DialogDescription>
            <span className="font-bold text-primary text-xl">${product.price.toFixed(2)}</span>
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
          <div className="aspect-square relative rounded-lg overflow-hidden">
             <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                data-ai-hint="bodega de vino"
              />
          </div>
          <div className="flex flex-col space-y-4">
            <div>
              <h4 className="font-semibold font-headline mb-2">Descripción</h4>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
             <div>
              <h4 className="font-semibold font-headline mb-2">Atributos</h4>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">Capacidad: {product.capacity} botellas</Badge>
                <Badge variant="outline">Material: {product.material}</Badge>
                <Badge variant="outline">Color: {product.color}</Badge>
                <Badge variant="outline">Tamaño: {product.sqMeters} M²</Badge>
                <Badge variant="outline">Ubicación: {product.location}</Badge>
                {product.features.map(f => <Badge key={f} variant="outline">{f}</Badge>)}
              </div>
            </div>
             <div>
              <h4 className="font-semibold font-headline mb-2">Generar con IA</h4>
               <p className="text-sm text-muted-foreground mb-3">Crea una descripción nueva y única para este producto usando IA.</p>
              <Button onClick={handleGenerateDescription} disabled={isGenerating}>
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generando...
                  </>
                ) : (
                  <>
                    <Bot className="mr-2 h-4 w-4" />
                    Generar Nueva Descripción
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
