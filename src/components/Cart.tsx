import { X, Trash2, ShoppingBag, CreditCard, ChevronRight } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
}

export default function Cart({ isOpen, onClose, cart, onRemoveItem, onClearCart }: CartProps) {
  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.game.price * item.quantity, 0);
  const totalOriginal = cart.reduce((sum, item) => {
    const orig = item.game.originalPrice || item.game.price;
    return sum + orig * item.quantity;
  }, 0);
  const savings = totalOriginal - subtotal;

  const handleCheckout = () => {
    alert('💳 Transacción iniciada: Reenviando datos a la pasarela cuántica seguro de Games3D-Knd. ¡Tus videojuegos y licencias holográficas de descarga se activarán de inmediato!');
    onClearCart();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Background shadow overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose} />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md">
          <div className="h-full flex flex-col bg-surface-cyber border-l border-primary/20 shadow-2xl overflow-y-scroll">
            {/* Header */}
            <div className="p-6 border-b border-primary/20 flex items-center justify-between">
              <h2 className="text-sm font-heading font-bold uppercase tracking-widest text-white flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-secondary" /> Carrito de Compras
              </h2>
              <button onClick={onClose} className="text-text-secondary-cyber hover:text-secondary p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items list */}
            <div className="flex-1 py-6 overflow-y-auto px-4 sm:px-6 bg-background-cyber/30">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                  <div className="bg-primary/10 p-5 rounded-full border border-primary/20">
                    <ShoppingBag className="w-10 h-10 text-text-secondary-cyber/50" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-sm text-white uppercase tracking-wider">Tu carro está vacío</h3>
                    <p className="text-xs text-text-secondary-cyber/70 max-w-[240px] mt-1 line-clamp-2 leading-relaxed">
                      Explora el catálogo futurista de juegos para comprar consolas, claves holográficas y skins.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {cart.map((item, idx) => (
                    <div key={`${item.game.id}-${item.platform}-${idx}`} className="flex py-4 border-b border-primary/15 items-center gap-4 relative">
                      <img
                        src={item.game.image}
                        alt={item.game.title}
                        className="w-20 h-20 object-cover rounded-xl border border-primary/20 shrink-0 pointer-events-none"
                        referrerPolicy="no-referrer"
                      />

                      <div className="flex-1">
                        <span className="bg-primary/20 text-secondary border border-primary/30 text-[9px] font-mono px-2 py-0.5 rounded uppercase font-bold tracking-wider">
                          {item.platform}
                        </span>
                        <h4 className="font-heading font-semibold text-xs text-white uppercase mt-1 tracking-tight truncate max-w-[180px]">
                          {item.game.title}
                        </h4>
                        <p className="text-[10px] text-text-secondary-cyber mt-0.5 font-mono">
                          Cantidad: {item.quantity}
                        </p>
                        
                        <div className="mt-1 flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-success-cyber">${item.game.price}</span>
                          {item.game.discount && (
                            <span className="text-[9px] font-mono bg-success-cyber/15 text-success-cyber rounded border border-success-cyber/20 px-1 font-bold">
                              -{item.game.discount}% OFF
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        onClick={() => onRemoveItem(idx)}
                        className="text-text-secondary-cyber/60 hover:text-rose-500 p-2 transition shrink-0"
                        title="Eliminar del Carrito"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Checkout Pricing footer summary */}
            {cart.length > 0 && (
              <div className="border-t border-primary/20 p-6 space-y-4 bg-surface-cyber">
                <div className="space-y-1.5 font-mono text-xs text-text-secondary-cyber">
                  <div className="flex justify-between">
                    <span>Subtotal del Catálogo</span>
                    <span>${totalOriginal.toFixed(2)}</span>
                  </div>
                  {savings > 0 && (
                    <div className="flex justify-between text-success-cyber">
                      <span>Descuentos Ahorrados</span>
                      <span>-${savings.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-primary/15">
                    <span>Total de Compra</span>
                    <span className="text-secondary">${subtotal.toFixed(2)} USD</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-4">
                  <button
                    onClick={onClearCart}
                    className="border border-rose-500/30 hover:bg-rose-500/10 text-rose-500 rounded-xl py-2.5 text-xs font-buttons uppercase font-semibold transition"
                  >
                    Vaciar Carro
                  </button>
                  <button
                    onClick={handleCheckout}
                    className="bg-gradient-to-r from-primary to-secondary hover:brightness-110 text-white rounded-xl py-2.5 text-xs font-buttons uppercase font-semibold flex items-center justify-center gap-2 border-none shadow-lg shadow-fuchsia-800/20"
                  >
                    <CreditCard className="w-4 h-4" /> Comprar <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
