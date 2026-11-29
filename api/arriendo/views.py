from django.shortcuts import get_object_or_404, render, redirect
from django.contrib.auth import login, logout, authenticate
from .forms import FormsArriendo
from django.shortcuts import render
from django.contrib import messages
from django.contrib.auth.decorators import login_required
from .models import arriendo
# Create your views here.

@login_required
def reporte(request):
    return render(request, 'arriendo/arrendar.html')

@login_required
def agregarArrendar(request):
    form = FormsArriendo()
    if request.method == 'POST':
        form = FormsArriendo(request.POST)
        if form.is_valid():
            arriendo_obj = form.save(commit=False)
            arriendo_obj.usuario = request.user
            arriendo_obj.save()
            messages.success(request, "Ingresado exitosamente")
            return redirect('historial_arriendo')
    data = {'form': form}
    return render(request, 'arriendo/arrendar.html', data)

@login_required
def listadoArriendo(request):
    preguntas = arriendo.objects.filter(usuario=request.user)
    data = {'preguntas' : preguntas}
    return render(request, 'arriendo/historial.html', data)

@login_required
def eliminar_Arriendo(request, id):
    proyecto = arriendo.objects.get(id = id)
    proyecto.delete()
    messages.success(request, "Eliminado")
    return redirect(to="historial_arriendo")

@login_required
def actualizarArriendo(request, id):
    proyecto = arriendo.objects.get(id = id)
    form = FormsArriendo(instance=proyecto)
    if request.method == 'POST':
        form = FormsArriendo(request.POST, instance=proyecto)
        if form.is_valid():
            form.save()
            messages.success(request, "Actualizado")
        return redirect('/historialArriendo')
    data = { 'form' : form}
    return render(request, 'arriendo/agregarArriendo.html', data)


