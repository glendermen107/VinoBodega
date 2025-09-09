"use client";

import { useState, useMemo } from 'react';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { wineCellars, materials, colors, capacities } from '@/lib/data';
import { ProductCard } from './product-card';
import type { WineCellar } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

const maxPrice = Math.max(...wineCellars.map(p => p.price));

export function CatalogClient() {
  const [priceRange, setPriceRange] = useState([0, maxPrice]);
  const [selectedCapacity, setSelectedCapacity] = useState<string | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  const filteredCellars = useMemo(() => {
    return wineCellars.filter(cellar => {
      const withinPrice = cellar.price >= priceRange[0] && cellar.price <= priceRange[1];
      const matchesCapacity = selectedCapacity ? cellar.capacity >= parseInt(selectedCapacity) : true;
      const matchesMaterial = selectedMaterial ? cellar.material === selectedMaterial : true;
      const matchesColor = selectedColor ? cellar.color === selectedColor : true;
      return withinPrice && matchesCapacity && matchesMaterial && matchesColor;
    });
  }, [priceRange, selectedCapacity, selectedMaterial, selectedColor]);

  const resetFilters = () => {
    setPriceRange([0, maxPrice]);
    setSelectedCapacity(null);
    setSelectedMaterial(null);
    setSelectedColor(null);
  };
  
  const hasActiveFilters = selectedCapacity || selectedMaterial || selectedColor || priceRange[0] > 0 || priceRange[1] < maxPrice;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-headline font-bold tracking-tight sm:text-5xl">Our Collection</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Find the perfect wine cellar to match your style and collection size.
        </p>
      </div>

      <div className="sticky top-14 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-4 -mx-4 px-4 border-b">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-lg flex justify-between items-center">
              Filters
              {hasActiveFilters && (
                <Button variant="ghost" size="sm" onClick={resetFilters}>
                  <X className="mr-2 h-4 w-4" />
                  Reset Filters
                </Button>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Price Range: ${priceRange[0]} - ${priceRange[1]}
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
                label="Capacity (bottles)"
                placeholder="Any Capacity"
                value={selectedCapacity}
                onValueChange={setSelectedCapacity}
                items={capacities.map(c => ({ value: c.toString(), label: `${c}+` }))}
              />
              <FilterSelect
                label="Material"
                placeholder="Any Material"
                value={selectedMaterial}
                onValueChange={setSelectedMaterial}
                items={materials.map(m => ({ value: m, label: m }))}
              />
              <FilterSelect
                label="Color"
                placeholder="Any Color"
                value={selectedColor}
                onValueChange={setSelectedColor}
                items={colors.map(c => ({ value: c, label: c }))}
              />
            </div>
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
            <h3 className="text-2xl font-headline">No Products Found</h3>
            <p className="text-muted-foreground mt-2">Try adjusting your filters to find what you're looking for.</p>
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
          <SelectItem value="any">Any</SelectItem>
          {items.map(item => (
            <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
