from django.shortcuts import render, redirect
from .forms import FormsProducto
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from .models import producto
from django.db.models import Q
from django.contrib.auth.models import User

# Create your views here.

@login_required
def indexProducto(request):
    return render(request, 'producto/addProducto.html')

@login_required
def seguimiento(request):
    return render(request, 'producto/seguimiento.html')

@login_required
def agregarProducto(request):
    if request.method == 'POST':
        form = FormsProducto(request.POST, files=request.FILES)
        if form.is_valid():
            form.save()
            messages.success(request, "PRODUCTO INGRESADO EXITOSAMENTE")
        return indexProducto(request)
    form = FormsProducto()
    data = {'form' : form}
    return render(request, 'producto/addProducto.html', data)

def listadoProducto(request):
    busqueda = request.GET.get("buscar")
    preguntas = producto.objects.all()
    if busqueda:
        preguntas = producto.objects.filter(
            Q(nombreProducto__icontains = busqueda)
        ).distinct()
    return render(request, 'producto/listarProducto.html',{'preguntas' : preguntas})

@login_required
def actualizarProducto(request, id):
    proyecto = producto.objects.get(id = id)
    form = FormsProducto(instance=proyecto)
    if request.method == 'POST':
        form = FormsProducto(request.POST, instance=proyecto)
        if form.is_valid():
            form.save()
            messages.success(request, "Actualizado")
        return redirect('/agregarProducto')
    data = { 'form' : form}
    return render(request, 'producto/addProducto.html', data)