"use client";

import { Product } from "@/types";
import React from "react";


interface ShelfProduct {
  id: number;
  name: string;
  image: string;
}

/** Size configuration for different breakpoints */
interface SizeConfig {
  /** Width of the shelf in pixels */
  width: number;
  /** Height of the shelf in pixels */
  height: number;
  /** Size of product spheres in pixels */
  productSize: number;
  /** Gap between shelves in pixels */
  shelfGap: number;
}

interface ShelfProps {
  products?: Product[];
  /** Gap between each wood panel in pixels. Default is 122. */
  shelfGap?: number;
  /** Width of the shelf in pixels. Default is 350. */
  shelfWidth?: number;
  /** Height of the shelf in pixels. Default is 470. */
  shelfHeight?: number;
  /** Size of product spheres in pixels. Default is 90. */
  productSize?: number;
  /** Custom size configurations for different breakpoints */
  sizes?: {
    /** Extra small screens (< 480px) */
    xs?: Partial<SizeConfig>;
    /** Small screens (480px - 640px) */
    sm?: Partial<SizeConfig>;
    /** Medium screens (640px - 768px) */
    md?: Partial<SizeConfig>;
    /** Large screens (768px - 1024px) */
    lg?: Partial<SizeConfig>;
    /** Extra large screens (>= 1024px) */
    xl?: Partial<SizeConfig>;
  };
  /** Callback when a product is clicked */
  onProductClick?: (product: Product) => void;
  /** Disable pointer cursor on products (for stalls view) */
  disablePointer?: boolean;
}

function ProductBox({
  product,
  index,
  size = 90,
  onClick,
  originalProduct,
  disablePointer = false,
}: {
  product: ShelfProduct;
  index: number;
  size?: number;
  onClick?: () => void;
  originalProduct?: Product;
  disablePointer?: boolean;
}) {
  const offsetX = index % 2 === 0 ? -10 : 10;

  const handleClick = () => {
    if (onClick && originalProduct) {
      // Dispatch custom event for the layout to catch
      const event = new CustomEvent('product-clicked', { detail: originalProduct });
      window.dispatchEvent(event);
    }
    onClick?.();
  };

  return (
    <div
      className={`relative h-36 transition-transform ${disablePointer ? '' : 'cursor-pointer hover:scale-110'}`}
      style={{
        width: `${size}px`,
        transform: `translateX(${offsetX}px)`,
      }}
      onClick={disablePointer ? undefined : handleClick}
    >
      {/* Main box with product image */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{
          background: `url(${product.image}) center/contain no-repeat`,
        }}
      >

        {/* Top-down shine highlight */}
        <div
          className="absolute rounded-xl"
          style={{
            top: "5%",
            left: "10%",
            width: "80%",
            height: "15%",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.3) 0%, transparent 100%)",
            filter: "blur(4px)",
          }}
        />
      </div>
    </div>
  );
}

export default function Shelf({
  products,
  shelfGap = 95,
  shelfWidth = 350,
  shelfHeight = 470,
  productSize = 90,
  sizes,
  disablePointer = false,
}: ShelfProps) {

  // Hook to get current breakpoint size
  const [currentSize, setCurrentSize] = React.useState<SizeConfig>({
    width: shelfWidth,
    height: shelfHeight,
    productSize: productSize,
    shelfGap: shelfGap,
  });

  React.useEffect(() => {
    const updateSize = () => {
      const width = window.innerWidth;

      // Default sizes (Mobile/Portait)
      let newSize: SizeConfig = {
        width: shelfWidth,
        height: shelfHeight,
        productSize: 100,
        shelfGap: shelfGap,
      };

      // Increase size for Medium screen (640px+) to match Large size
      if (width >= 640 && width < 768) {
        newSize = {
          width: 420,
          height: 530,
          productSize: 115,
          shelfGap: 120,
        };
      }
      // Increase size for Large screen (768px+)
      else if (width >= 768 && width < 1024) {
        newSize = {
          width: 420,
          height: 530,
          productSize: 115,
          shelfGap: 120,
        };
      }
      // Increase size for Extra Large screen (1024px+)
      else if (width >= 1024) {
        newSize = {
          width: 470,
          height: 610,
          productSize: 125,
          shelfGap: 178,
        };
      }

      // Override with custom sizes if provided via props
      if (sizes) {
        if (width < 480 && sizes.xs) {
          newSize = { ...newSize, ...sizes.xs };
        } else if (width >= 480 && width < 640 && sizes.sm) {
          newSize = { ...newSize, ...sizes.sm };
        } else if (width >= 640 && width < 768 && sizes.md) {
          newSize = { ...newSize, ...sizes.md };
        } else if (width >= 768 && width < 1024 && sizes.lg) {
          newSize = { ...newSize, ...sizes.lg };
        } else if (width >= 1024 && sizes.xl) {
          newSize = { ...newSize, ...sizes.xl };
        }
      }

      setCurrentSize(newSize);
    };

    updateSize();
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', updateSize);
      return () => window.removeEventListener('resize', updateSize);
    }
  }, [shelfWidth, shelfHeight, productSize, shelfGap, sizes]);

  // Create a mapping to keep original products for click events
  const productMapping: Map<number, Product> = new Map();

  // Transform Product[] to ShelfProduct[] format
  const shelfItems: ShelfProduct[] =
    products && products.length > 0
      ? products.map((product) => {
          productMapping.set(product.ID, product);
          return {
            id: product.ID,
            name: product.title,
            image:
              product.images?.[0]?.url ||
              "/item_image/package.png",
          };
        })
      : [];

  return (
    <div
      className="w-full flex items-center justify-center"
    >
      <div
        className="relative"
        style={{
          width: `${currentSize.width}px`,
          height: `${currentSize.height}px`,
        }}
      >
        {/* Back-left vertical post */}
        <div
          className="absolute"
          style={{
            left: "25px",
            top: "0px",
            bottom: "0",
            width: "14px",
            background:
              "linear-gradient(90deg, #0d0d0d 0%, #1a1a1a 50%, #0d0d0d 100%)",
            boxShadow: "inset 0 0 4px rgba(0,0,0,0.8)",
          }}
        ></div>

        {/* Back-right vertical post */}
        <div
          className="absolute"
          style={{
            right: "25px",
            top: "0px",
            bottom: "0",
            width: "14px",
            background:
              "linear-gradient(90deg, #0d0d0d 0%, #1a1a1a 50%, #0d0d0d 100%)",
            boxShadow: "inset 0 0 4px rgba(0,0,0,0.8)",
          }}
        ></div>

        {/* Front-left vertical post */}
        <div
          className="absolute left-1 top-0 bottom-0"
          style={{
            width: "18px",
            background: `linear-gradient(90deg,
              #1a1a1a 0%,
              #2d2d2d 20%,
              #3a3a3a 35%,
              #2d2d2d 50%,
              #1a1a1a 70%,
              #0d0d0d 100%)`,
            boxShadow: `
              inset -1px 0 2px rgba(255,255,255,0.15),
              inset 2px 0 4px rgba(0,0,0,0.3),
              6px 0 12px rgba(0,0,0,0.4)
            `,
          }}
        >
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={`left-hole-${i}`}
              className="absolute left-1/2 -translate-x-1/2"
              style={{
                top: `${15 + i * 20}px`,
                width: "7px",
                height: "12px",
                background: "linear-gradient(180deg, #000 0%, #111 100%)",
                borderRadius: "2px",
                boxShadow: `
                  inset 0 2px 3px rgba(0,0,0,0.9),
                  0 1px 0 rgba(255,255,255,0.05)
                `,
              }}
            />
          ))}
        </div>

        {/* Front-right vertical post */}
        <div
          className="absolute right-0 top-0 bottom-0"
          style={{
            width: "18px",
            background: `linear-gradient(90deg,
              #0d0d0d 0%,
              #1a1a1a 30%,
              #2d2d2d 50%,
              #3a3a3a 65%,
              #2d2d2d 80%,
              #1a1a1a 100%)`,
            boxShadow: `
              inset 1px 0 2px rgba(255,255,255,0.15),
              inset -2px 0 4px rgba(0,0,0,0.3),
              -6px 0 12px rgba(0,0,0,0.4)
            `,
          }}
        >
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={`right-hole-${i}`}
              className="absolute left-1/2 -translate-x-1/2"
              style={{
                top: `${15 + i * 20}px`,
                width: "7px",
                height: "12px",
                background: "linear-gradient(180deg, #000 0%, #111 100%)",
                borderRadius: "2px",
                boxShadow: `
                  inset 0 2px 3px rgba(0,0,0,0.9),
                  0 1px 0 rgba(255,255,255,0.05)
                `,
              }}
            />
          ))}
        </div>

        {/* Top horizontal beam */}
        <div
          className="absolute left-4 right-4 top-0"
          style={{
            height: "14px",
            background:
              "linear-gradient(180deg, #333 0%, #222 30%, #1a1a1a 70%, #111 100%)",
            boxShadow: `
              0 4px 8px rgba(0,0,0,0.5),
              inset 0 2px 0 rgba(255,255,255,0.1),
              inset 0 -1px 0 rgba(0,0,0,0.3)
            `,
          }}
        />

        {[0, 1, 2, 3].map((index) => {
          const topPosition = 50 + index * currentSize.shelfGap;
          const shelfProducts = shelfItems.slice(index * 2, index * 2 + 2);
          return (
            <div
              key={`shelf-${index}`}
              className="absolute left-5 right-4"
              style={{
                top: `${topPosition}px`,
              }}
            >
              {/* Horizontal support bars (black metal rods) */}
              {/* <div
                className="absolute left-0 right-0"
                style={{
                  top: "16px",
                  height: "10px",
                  background:
                    "linear-gradient(180deg, #2a2a2a 0%, #1a1a1a 50%, #0f0f0f 100%)",
                  boxShadow: `
                    0 3px 6px rgba(0,0,0,0.5),
                    inset 0 1px 0 rgba(255,255,255,0.1)
                  `,
                  zIndex: 1,
                }}
              /> */}

              {/* 3D Wooden shelf board */}
              <div
                className="relative"
                style={{
                  height: "15px",
                  zIndex: 10,
                }}
              >
                {/* Upper surface of wood panel */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{
                    background: `linear-gradient(180deg,
                      #e8c99b 0%,
                      #ddb986 15%,
                      #d4a878 30%,
                      #c89860 50%,
                      #d4a878 70%,
                      #ddb986 85%,
                      #e8c99b 100%)`,
                    boxShadow: `
                      inset 0 0 20px rgba(139, 90, 43, 0.2),
                      inset 0 -3px 8px rgba(0,0,0,0.15),
                      0 -2px 4px rgba(255,255,255,0.1)
                    `,
                    borderRadius: "1px",
                  }}
                >

                  {/* Light reflection */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(135deg,
                        rgba(255,255,255,0.2) 0%,
                        rgba(255,255,255,0.1) 20%,
                        transparent 40%,
                        transparent 100%)`,
                    }}
                  />
                </div>

                {/* Front edge */}
                 <div
                  className="absolute left-0 right-0"
                  style={{
                    top: "6px",
                    height: "10px",
                    background: `linear-gradient(180deg,
                      #c8946a 0%,
                      #b8845e 20%,
                      #a67550 50%,
                      #8b5a2b 80%,
                      #7a4a20 100%)`,
                    boxShadow: `
                      inset 0 2px 4px rgba(255,220,180,0.2),
                      inset 0 -2px 6px rgba(0,0,0,0.4),
                      0 4px 8px rgba(0,0,0,0.3)
                    `,
                    borderRadius: "0 0 2px 2px",
                  }}
                >
                  {Array.from({ length: 20 }).map((_, i) => (
                    <div
                      key={`v-grain-${index}-${i}`}
                      className="absolute top-0 bottom-0"
                      style={{
                        left: `${3 + i * 5}%`,
                        width: "1px",
                        background: `linear-gradient(180deg,
                          rgba(139, 90, 43, 0.2) 0%,
                          rgba(139, 90, 43, 0.4) 50%,
                          rgba(139, 90, 43, 0.2) 100%)`,
                      }}
                    />
                  ))}
                </div>
              </div>

              <div
                className="absolute left-0 right-0 flex justify-around items-end"
                style={{
                  top: "-129px",
                  zIndex: 20,
                  paddingLeft: "20px",
                  paddingRight: "20px",
                }}
              >
                {shelfProducts.map((product, productIndex) => (
                  <ProductBox
                    key={product.id}
                    product={product}
                    index={productIndex}
                    size={currentSize.productSize}
                    onClick={() => {}}
                    originalProduct={productMapping.get(product.id)}
                    disablePointer={disablePointer}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
