from django.shortcuts import render, HttpResponse, redirect
from django.contrib import messages
from carritoCompra.forms import PostForm
from carritoCompra.models import ItemCarrito

# Create your views here.
from .Carrito import Carrito
from productos.models import producto

def indexCarrito(request):
    return render(request, "carro/carritoCompra.html")

def agregar_producto(request, producto_id):
    carrito = Carrito(request)
    Producto = producto.objects.get(id=producto_id)
    carrito.agregar(Producto)
    return redirect("listado_producto")

def eliminar_producto(request, producto_id):
    carrito = Carrito(request)
    Producto = producto.objects.get(id=producto_id)
    carrito.eliminar(Producto)
    return redirect("carrito")

def restar_producto(request, producto_id):
    carrito = Carrito(request)
    Producto = producto.objects.get(id=producto_id)
    
    carrito.restar(Producto)
    return redirect("carrito")

def sumar_producto(request, producto_id):
    carrito = Carrito(request)
    Producto = producto.objects.get(id=producto_id)
    carrito.sumar(Producto)
    return redirect("carrito")

def limpiar_carrito(request):
    carrito = Carrito(request)
    carrito.limpiar()
    return redirect("carrito")

def guardar_carrito_en_db(request):
    carrito = Carrito(request)
    try:
        carrito_obj = carrito.guardar_en_db()
        carrito_obj.usuario = request.user
        carrito_obj.save()
        messages.success(request, "Su proceso de pago se procesará en cuanto nos comuniquemos con usted, gracias por preferirnos.")
    except Exception as e:
        messages.error(request, f"Hubo un error al guardar el carrito: {str(e)}")
    return render(request, "carro/carritoCompra.html")

def listadoCarritoCompra(request):
    preguntas= ItemCarrito.objects.filter(usuario=request.user)
    data = {'preguntas' : preguntas}
    return render(request, 'producto/seguimiento.html', data)

def listadoCarritoCompraa(request):
    preguntas= ItemCarrito.objects.filter(usuario=request.user)
    data = {'preguntas' : preguntas}
    return render(request, 'producto/seguimientoCrud.html', data)

def actualizarReparacionn(request, id):
    proyecto = ItemCarrito.objects.get(id = id)
    form = PostForm(instance=proyecto)
    if request.method == 'POST':
        form = PostForm(request.POST, instance=proyecto)
        if form.is_valid():
            form.save()
            messages.success(request, "Actualizado")
        return redirect('/seguimientoCrud')
    data = { 'form' : form}
    return render(request, 'producto/formularioSeguimiento.html', data)