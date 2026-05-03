import type { Product } from "../types";

export const PRODUCTS: Product[] = [
  { id: 1, name: "LED лампа A60 10W E27", description: "Светодиодная лампа общего назначения, тёплый свет.", price: 89.9, category: "LED", power_watts: 10, base_type: "E27", color_temp: 2700, stock: 150 },
  { id: 2, name: "LED лампа A60 12W E27", description: "Светодиодная лампа повышенной яркости.", price: 109.9, category: "LED", power_watts: 12, base_type: "E27", color_temp: 4000, stock: 120 },
  { id: 3, name: "LED лампа G45 7W E14", description: "Светодиодная лампа-шар для бра и люстр.", price: 75.5, category: "LED", power_watts: 7, base_type: "E14", color_temp: 3000, stock: 200 },
  { id: 4, name: "LED лампа GU10 5W", description: "Точечная светодиодная лампа для встраиваемых светильников.", price: 129.0, category: "LED", power_watts: 5, base_type: "GU10", color_temp: 4000, stock: 180 },
  { id: 5, name: "LED лампа C37 свеча 6W E14", description: "Светодиодная лампа в форме свечи.", price: 82.0, category: "LED", power_watts: 6, base_type: "E14", color_temp: 2700, stock: 160 },
  { id: 6, name: "LED лампа A65 15W E27", description: "Мощная светодиодная лампа для больших помещений.", price: 159.0, category: "LED", power_watts: 15, base_type: "E27", color_temp: 6500, stock: 90 },
  { id: 7, name: "LED лампа R63 8W E27", description: "Зеркальная светодиодная лампа направленного света.", price: 139.0, category: "LED", power_watts: 8, base_type: "E27", color_temp: 4000, stock: 70 },
  { id: 8, name: "LED филаментная A60 8W E27", description: "Декоративная филаментная лампа в стиле ретро.", price: 199.0, category: "LED", power_watts: 8, base_type: "E27", color_temp: 2700, stock: 60 },
  { id: 9, name: "Лампа накаливания A55 60W E27", description: "Стандартная лампа накаливания общего назначения.", price: 29.9, category: "Накаливания", power_watts: 60, base_type: "E27", color_temp: 2700, stock: 300 },
  { id: 10, name: "Лампа накаливания A55 100W E27", description: "Лампа накаливания повышенной мощности.", price: 34.9, category: "Накаливания", power_watts: 100, base_type: "E27", color_temp: 2700, stock: 220 },
  { id: 11, name: "Лампа накаливания свеча 40W E14", description: "Лампа накаливания в форме свечи для люстр.", price: 32.0, category: "Накаливания", power_watts: 40, base_type: "E14", color_temp: 2700, stock: 180 },
  { id: 12, name: "Лампа накаливания шар G45 25W E14", description: "Декоративная лампа накаливания.", price: 28.5, category: "Накаливания", power_watts: 25, base_type: "E14", color_temp: 2700, stock: 140 },
  { id: 13, name: "Лампа накаливания зеркальная R63 60W E27", description: "Лампа направленного света с зеркальным отражателем.", price: 69.0, category: "Накаливания", power_watts: 60, base_type: "E27", color_temp: 2700, stock: 80 },
  { id: 14, name: "Лампа накаливания A55 75W E27", description: "Лампа накаливания средней мощности.", price: 31.5, category: "Накаливания", power_watts: 75, base_type: "E27", color_temp: 2700, stock: 250 },
  { id: 15, name: "Галогенная лампа JCDR 35W GU5.3", description: "Галогенная точечная лампа с отражателем.", price: 119.0, category: "Галогенные", power_watts: 35, base_type: "GU5.3", color_temp: 3000, stock: 110 },
  { id: 16, name: "Галогенная лампа JCDR 50W GU10", description: "Галогенная точечная лампа с цоколем GU10.", price: 139.0, category: "Галогенные", power_watts: 50, base_type: "GU10", color_temp: 3000, stock: 95 },
  { id: 17, name: "Галогенная лампа A55 42W E27", description: "Галогенная лампа эконом-класса вместо накаливания.", price: 89.0, category: "Галогенные", power_watts: 42, base_type: "E27", color_temp: 2900, stock: 130 },
  { id: 18, name: "Галогенная лампа G9 40W", description: "Капсульная галогенная лампа G9.", price: 99.0, category: "Галогенные", power_watts: 40, base_type: "G9", color_temp: 3000, stock: 75 },
  { id: 19, name: "Галогенная лампа JC 20W G4", description: "Капсульная галогенная лампа G4 для подсветки.", price: 69.0, category: "Галогенные", power_watts: 20, base_type: "G4", color_temp: 3000, stock: 200 },
  { id: 20, name: "Галогенная лампа JCDR 75W GU5.3", description: "Мощная галогенная точечная лампа.", price: 149.0, category: "Галогенные", power_watts: 75, base_type: "GU5.3", color_temp: 3000, stock: 60 },
];

export function findProduct(id: number): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
