from django.shortcuts import render
from .forms import FormsPromocion
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from .models import promociones
from django.db.models import Q
# Create your views here.


@login_required
def indexPromoción(request):
    return render(request, 'promoción/promoción.html')


@login_required
def agregarPromoción(request):
    if request.method == 'POST':
        form = FormsPromocion(request.POST, files=request.FILES)
        if form.is_valid():
            form.save()
            messages.success(request, "PROMOCIÓN INGRESADO EXITOSAMENTE")
        return indexPromoción(request)
    form = FormsPromocion()
    data = {'form' : form}
    return render(request, 'promoción/promoción.html', data)

@login_required
def listadoPromoción(request):
    preguntas = promociones.objects.all()
    data = {'preguntas' : preguntas}
    return render(request, 'promoción/listarPromoción.html', data)