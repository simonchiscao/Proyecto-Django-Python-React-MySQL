from django.contrib import messages
from django.shortcuts import render, redirect
from .models import productoReparación
from .forms import ProductoReparacionForm
from django.db.models import Q

def crear_producto_reparacion(request):
    if request.method == 'POST':
        form = ProductoReparacionForm(request.POST)
        if form.is_valid():
            form.save()
            messages.success(request, "Ingresado exitosamente")
            return redirect('crear_producto_reparación')
    else:
        form = ProductoReparacionForm()
    
    return render(request, 'inventarioStock/agregarStock.html', {'form': form})

def listadoProductoInventario(request):
    busqueda = request.GET.get("buscar")
    preguntas = productoReparación.objects.all()
    if busqueda:
        preguntas = productoReparación.objects.filter(
            Q(nombreProductoReparación__icontains = busqueda)
        ).distinct()
    data = {'preguntas' : preguntas}
    return render(request, 'inventarioStock/inventarioStock.html', data)

def eliminarProductoInventario(request, id):
    proyecto = productoReparación.objects.get(id = id)
    proyecto.delete()
    messages.success(request, "Eliminado")
    return redirect(to="listado_producto_inventario")

def actualizarProductoInventario(request, id):
    proyecto = productoReparación.objects.get(id = id)
    form = ProductoReparacionForm(instance=proyecto)
    if request.method == 'POST':
        form = ProductoReparacionForm(request.POST, instance=proyecto)
        if form.is_valid():
            form.save()
            messages.success(request, "Actualizado")
        return redirect('listado_producto_inventario')
    data = { 'form' : form}
    return render(request, 'inventarioStock/agregarStock.html', data)


