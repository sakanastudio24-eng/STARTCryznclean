"use client";
import React from "react";
import { Car, Truck, Bus } from "lucide-react";

interface CorporateVehicleSizeBarProps {
  selectedSize: string;
  onSizeChange: (size: string) => void;
}

export default function CorporateVehicleSizeBar({ selectedSize, onSizeChange }: CorporateVehicleSizeBarProps) {
  const vehicleSizes = [
    {
      id: "small",
      label: "Small",
      description: "Sedan, Coupe",
      icon: Car,
      multiplier: "100%"
    },
    {
      id: "medium", 
      label: "Medium",
      description: "SUV, Truck",
      icon: Truck,
      multiplier: "120%"
    },
    {
      id: "large",
      label: "Large", 
      description: "Van, Large SUV",
      icon: Bus,
      multiplier: "140%"
    }
  ];

  return (
    <div className="bg-white border-b border-slate-200 sticky top-16 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="flex flex-col gap-3 sm:gap-4">
          {/* Header - Mobile optimized */}
          <div className="text-center sm:text-left">
            <h2 className="text-base sm:text-lg font-semibold text-slate-900">Select Vehicle Size</h2>
            <p className="text-xs sm:text-sm text-slate-600">Prices update automatically</p>
          </div>
          
          {/* Size buttons - Mobile optimized */}
          <div className="grid grid-cols-3 gap-1 sm:flex sm:gap-2">
            {vehicleSizes.map((size) => {
              const Icon = size.icon;
              const isSelected = selectedSize === size.id;
              return (
                <button
                  key={size.id}
                  onClick={() => onSizeChange(size.id)}
                  className={`flex flex-col sm:flex-row items-center gap-1 sm:gap-2 px-1 sm:px-4 py-2 sm:py-2 rounded-lg border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5A93]/40 focus-visible:ring-offset-2 ${
                    isSelected
                      ? "border-[#1F5A93] bg-[#1F5A93] text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  }`}
                  aria-pressed={isSelected}
                  aria-label={`Select ${size.label} vehicle size`}
                  onKeyDown={(e) => e.key === 'Enter' && onSizeChange(size.id)}
                >
                  <Icon className="w-4 h-4 sm:w-4 sm:h-4" aria-hidden="true" />
                  <div className="flex flex-col sm:flex-row items-center gap-0 sm:gap-1">
                    <span className="text-xs sm:text-sm font-medium">{size.label}</span>
                    <span className="text-xs font-semibold">{size.multiplier}</span>
                  </div>
                  <span className="text-xs opacity-75 hidden sm:inline">({size.description})</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
