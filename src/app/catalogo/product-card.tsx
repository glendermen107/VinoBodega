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
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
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
        <CardDescription>{description}</CardDescription>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="secondary" className="w-full">
              <Bot className="mr-2 h-4 w-4" />
              Generar Descripción
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Generar Descripción con IA</DialogTitle>
              <DialogDescription>
                Crea una descripción nueva y única para "{product.name}" usando IA.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <h4 className="font-semibold font-headline">Atributos del Producto</h4>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">Capacidad: {product.capacity} botellas</Badge>
                <Badge variant="outline">Material: {product.material}</Badge>
                <Badge variant="outline">Color: {product.color}</Badge>
                {product.features.map(f => <Badge key={f} variant="outline">{f}</Badge>)}
              </div>
              <Button onClick={handleGenerateDescription} disabled={isGenerating} className="w-full">
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generando...
                  </>
                ) : (
                  <>
                    <Bot className="mr-2 h-4 w-4" />
                    Generar Ahora
                  </>
                )}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
}
