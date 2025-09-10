"use client";

import { useState, useMemo } from 'react';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { wineCellars, materials, colors, capacities, sqMeters, locations } from '@/lib/data';
import { ProductCard } from './product-card';
import type { WineCellar } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

const maxPrice = Math.max(...wineCellars.map(p => p.price));

export function CatalogClient() {
  const [priceRange, setPriceRange] = useState([0, maxPrice]);
  const [selectedCapacity, setSelectedCapacity] = useState<string | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedSqMeters, setSelectedSqMeters] = useState<string | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);

  const filteredCellars = useMemo(() => {
    return wineCellars.filter(cellar => {
      const withinPrice = cellar.price >= priceRange[0] && cellar.price <= priceRange[1];
      const matchesCapacity = selectedCapacity ? cellar.capacity >= parseInt(selectedCapacity) : true;
      const matchesMaterial = selectedMaterial ? cellar.material === selectedMaterial : true;
      const matchesColor = selectedColor ? cellar.color === selectedColor : true;
      const matchesSqMeters = selectedSqMeters ? cellar.sqMeters >= parseInt(selectedSqMeters) : true;
      const matchesLocation = selectedLocation ? cellar.location === selectedLocation : true;
      return withinPrice && matchesCapacity && matchesMaterial && matchesColor && matchesSqMeters && matchesLocation;
    });
  }, [priceRange, selectedCapacity, selectedMaterial, selectedColor, selectedSqMeters, selectedLocation]);

  const resetFilters = () => {
    setPriceRange([0, maxPrice]);
    setSelectedCapacity(null);
    setSelectedMaterial(null);
    setSelectedColor(null);
    setSelectedSqMeters(null);
    setSelectedLocation(null);
  };
  
  const hasActiveFilters = selectedCapacity || selectedMaterial || selectedColor || selectedSqMeters || selectedLocation || priceRange[0] > 0 || priceRange[1] < maxPrice;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-headline font-bold tracking-tight sm:text-5xl">Nuestra Colección</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Encuentre la bodega de vino perfecta que combine con su estilo y el tamaño de su colección.
        </p>
      </div>

      <div className="sticky top-14 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-4 -mx-4 px-4 border-b">
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
              <div className="xl:col-span-2">
                <label className="block text-sm font-medium text-foreground mb-2">
                  Rango de Precios: ${priceRange[0]} - ${priceRange[1]}
                </label>
                <Slider
                  min={0}
                  max={maxPrice}
                  step={50}
                  value={priceRange}
                  onValueChange={(value) => setPriceRange(value)}
                />
              </div>
              <FilterSelect
                label="Capacidad (botellas)"
                placeholder="Cualquier Capacidad"
                value={selectedCapacity}
                onValueChange={setSelectedCapacity}
                items={capacities.map(c => ({ value: c.toString(), label: `${c}+` }))}
              />
              <FilterSelect
                label="Material"
                placeholder="Cualquier Material"
                value={selectedMaterial}
                onValueChange={setSelectedMaterial}
                items={materials.map(m => ({ value: m, label: m }))}
              />
              <FilterSelect
                label="Color"
                placeholder="Cualquier Color"
                value={selectedColor}
                onValueChange={setSelectedColor}
                items={colors.map(c => ({ value: c, label: c }))}
              />
               <FilterSelect
                label="M² (mínimo)"
                placeholder="Cualquier Tamaño"
                value={selectedSqMeters}
                onValueChange={setSelectedSqMeters}
                items={sqMeters.map(s => ({ value: s.toString(), label: `${s}m²` }))}
              />
              <FilterSelect
                label="Ubicación"
                placeholder="Cualquier Ubicación"
                value={selectedLocation}
                onValueChange={setSelectedLocation}
                items={locations.map(l => ({ value: l, label: l }))}
              />
            </div>
             {hasActiveFilters && (
                <div className="mt-4 flex justify-end">
                    <Button variant="ghost" size="sm" onClick={resetFilters}>
                        <X className="mr-2 h-4 w-4" />
                        Restablecer Filtros
                    </Button>
                </div>
              )}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-8 pt-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredCellars.length > 0 ? (
          filteredCellars.map((cellar: WineCellar) => (
            <ProductCard key={cellar.id} product={cellar} />
          ))
        ) : (
          <div className="col-span-full text-center py-20">
            <h3 className="text-2xl font-headline">No se encontraron productos</h3>
            <p className="text-muted-foreground mt-2">Intente ajustar sus filtros para encontrar lo que busca.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function FilterSelect({ label, placeholder, value, onValueChange, items }: {
  label: string,
  placeholder: string,
  value: string | null,
  onValueChange: (value: string | null) => void,
  items: { value: string, label: string }[]
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-foreground mb-2">{label}</label>
      <Select value={value ?? ""} onValueChange={(v) => onValueChange(v === "any" ? null : v)}>
        <SelectTrigger>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="any">Cualquiera</SelectItem>
          {items.map(item => (
            <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
