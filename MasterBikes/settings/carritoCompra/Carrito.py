from decimal import Decimal
from .models import ItemCarrito

class Carrito:
    def __init__(self, request):
        self.request = request
        self.session = request.session
        carrito = self.session.get("carrito")
        if not carrito:
            carrito = {}
            self.session["carrito"] = carrito
        self.carrito = carrito

    def agregar(self, producto):
        id = str(producto.id)
        if id not in self.carrito.keys():
            self.carrito[id] = {
                "producto_id": producto.id,
                "nombre": producto.nombreProducto,
                "precio": str(producto.precioProducto),
                "cantidad": 1
            }
        self.guardar_carrito()

    def guardar_carrito(self):
        self.session["carrito"] = self.carrito
        self.session.modified = True

    def eliminar(self, producto):
        id = str(producto.id)
        if id in self.carrito:
            del self.carrito[id]
            self.guardar_carrito()

    def restar(self, producto):
        for key, value in self.carrito.items():
                if key==str(producto.id):
                    value["cantidad"]=value["cantidad"]-1
                    value["precio"] = float(Decimal(str(value["precio"])) - producto.precioProducto)
                    if value["cantidad"]<1:
                        self.eliminar(producto)
                    break
        self.guardar_carrito()
    
    def sumar(self, producto):
        for key, value in self.carrito.items():
                if key==str(producto.id):
                    value["cantidad"]=value["cantidad"]+1
                    value["precio"] = float(Decimal(str(value["precio"])) + producto.precioProducto)
                    break
        self.guardar_carrito()


    def limpiar(self):
        self.session["carrito"] = {}
        self.session.modified = True
    
    def guardar_en_db(self):
        usuario = self.request.user
        carrito_obj = None
        for item in self.carrito.values():
            item_carrito = ItemCarrito.objects.create(
                producto_id=item["producto_id"],
                nombre=item["nombre"],
                precio=item["precio"],
                cantidad=item["cantidad"],
                usuario=usuario 
            )
            item_carrito.save()
            carrito_obj = item_carrito
        return carrito_obj