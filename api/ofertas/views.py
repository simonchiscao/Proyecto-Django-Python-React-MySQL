from django.shortcuts import render
from .forms import FormsOfertas
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from .models import ofertas
from django.db.models import Q
# Create your views here.


@login_required
def indexOfertas(request):
    return render(request, 'ofertas/ofertas.html')


@login_required
def agregarOfertas(request):
    if request.method == 'POST':
        form = FormsOfertas(request.POST, files=request.FILES)
        if form.is_valid():
            form.save()
            messages.success(request, "OFERTAS INGRESADO EXITOSAMENTE")
        return indexOfertas(request)
    form = FormsOfertas()
    data = {'form' : form}
    return render(request, 'ofertas/ofertas.html', data)

@login_required
def listadoOfertas(request):
    preguntas = ofertas.objects.all()
    data = {'preguntas' : preguntas}
    return render(request, 'ofertas/listadoOfertas.html', data)