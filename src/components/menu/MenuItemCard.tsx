/**
 * Menu item card component.
 * Displays item image, name, description, and pricing.
 */

import { motion } from "framer-motion";
import type { MenuItemDTO } from "../../types/catalog.types";
import { MenuItemImage } from "./MenuItemImage";
import { MenuItemDescription } from "./MenuItemDescription";
import { MenuItemVariations } from "./MenuItemVariations";

interface MenuItemCardProps {
  item: MenuItemDTO;
  /** Animation delay for staggered entrance */
  index?: number;
}

export function MenuItemCard({ item, index = 0 }: MenuItemCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05, ease: "easeOut" }}
      className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow duration-200"
      aria-labelledby={`item-name-${item.id}`}
    >
      {/* Item image */}
      <div className="aspect-[16/9] w-full overflow-hidden bg-gray-100 dark:bg-gray-700">
        <MenuItemImage
          src={item.imageUrl}
          alt={item.name}
          className="transition-transform duration-300 hover:scale-105"
        />
      </div>

      {/* Item content */}
      <div className="p-4 space-y-2">
        {/* Name */}
        <h3
          id={`item-name-${item.id}`}
          className="font-semibold text-gray-900 dark:text-white text-base leading-tight"
        >
          {item.name}
        </h3>

        {/* Description */}
        <MenuItemDescription
          description={item.description}
          descriptionHtml={item.descriptionHtml}
        />

        {/* Price / Variations */}
        <div className="pt-1">
          <MenuItemVariations variations={item.variations} />
        </div>
      </div>
    </motion.article>
  );
}
