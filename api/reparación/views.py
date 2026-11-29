from django.shortcuts import render
from django.shortcuts import get_object_or_404, render, redirect
from .forms import FormsReparación
from django.shortcuts import render
from django.contrib import messages
from django.contrib.auth.decorators import login_required
from .models import reparación
from django.db.models import Q
from django.template.loader import render_to_string
from django.core.mail import EmailMessage
from django.conf import settings




def formularioCorreo(request):
    return render(request,'correo/formularioCorreo.html')


def contact(request):
    if request.method == 'POST':
        name = request.POST['name']
        email = request.POST['email']
        subject = request.POST['subject']
        message = request.POST['message']
        
        print(name, email, subject, message)

    return redirect('formularioCorreo')


@login_required
def reporte(request):
    return render(request, 'reparacion/reparacion.html')

@login_required
def agregarReparacion(request):
    form = FormsReparación()
    if request.method == 'POST':
        form = FormsReparación(request.POST)
        if form.is_valid():
            arriendo_obj = form.save(commit=False)
            arriendo_obj.usuario = request.user
            arriendo_obj.save()
            messages.success(request, "Ingresado exitosamente")
            return redirect('historial_reparacion')
    data = {'form': form}
    return render(request, 'reparacion/reparacion.html', data)

@login_required
def listadoReparacion(request):
    busqueda = request.GET.get("buscar")
    preguntas = reparación.objects.filter(usuario=request.user)
    if busqueda:
        preguntas = reparación.objects.filter(
            Q(dia_reparación__icontains = busqueda) | 
            Q(hora_reparación__icontains = busqueda) |
            Q(problema_reparación__icontains = busqueda)
        ).distinct()
    data = {'preguntas' : preguntas}
    return render(request, 'reparacion/historial.html', data)

def eliminar_Reparación(request, id):
    proyecto = reparación.objects.get(id = id)
    proyecto.delete()
    messages.success(request, "Eliminado")
    return redirect(to="historial_reparacion")

@login_required
def actualizarReparacion(request, id):
    proyecto = reparación.objects.get(id = id)
    form = FormsReparación(instance=proyecto)
    if request.method == 'POST':
        form = FormsReparación(request.POST, instance=proyecto)
        if form.is_valid():
            form.save()
            messages.success(request, "Actualizado")
        return redirect('/historialReparacion')
    data = { 'form' : form}
    return render(request, 'reparacion/reparacion.html', data)