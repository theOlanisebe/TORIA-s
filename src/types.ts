import React from 'react';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}

export const products: Product[] = [
  { 
    id: "1", 
    name: "The Adire Silk Slip", 
    price: 135.00, 
    category: "Dresses", 
    image: "https://images.unsplash.com/photo-1589156229687-496a31ad1d1f?auto=format&fit=crop&q=80&w=800", 
    description: "A modern interpretation of traditional Adire. Hand-dyed silk that drapes like a second skin." 
  },
  { 
    id: "2", 
    name: "Linen Wrap Top", 
    price: 95.00, 
    category: "Tops", 
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=800", 
    description: "Structured yet soft. A versatile wrap top inspired by West African silhouettes." 
  },
  { 
    id: "3", 
    name: "Woven Raffia Trouser", 
    price: 155.00, 
    category: "Bottoms", 
    image: "https://images.unsplash.com/photo-1523944339743-0fe06f079939?auto=format&fit=crop&q=80&w=800", 
    description: "Textural depth meets minimalist design. Crafted from a premium linen-raffia blend." 
  },
  { 
    id: "4", 
    name: "The Sculpted Kaftan", 
    price: 180.00, 
    category: "Dresses", 
    image: "https://images.unsplash.com/photo-1485331129317-1717811a2b75?auto=format&fit=crop&q=80&w=800", 
    description: "An architectural silhouette for the modern woman. Effortless elegance in every fold." 
  },
  { 
    id: "5", 
    name: "Minimalist Buba Set", 
    price: 210.00, 
    category: "Sets", 
    image: "https://images.unsplash.com/photo-1524222717473-730000096953?auto=format&fit=crop&q=80&w=800", 
    description: "A contemporary take on the classic Buba. Clean lines and premium organic cotton." 
  },
  { 
    id: "6", 
    name: "Terra Cotta Midi", 
    price: 125.00, 
    category: "Bottoms", 
    image: "https://images.unsplash.com/photo-1560457079-9a6532ccb118?auto=format&fit=crop&q=80&w=800", 
    description: "Inspired by the rich earth tones of the continent. Tailored for a perfect fit." 
  }
];
