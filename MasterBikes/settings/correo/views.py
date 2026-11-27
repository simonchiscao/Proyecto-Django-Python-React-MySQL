from django.shortcuts import render, redirect
from django.core.mail import send_mail
from django.conf import settings
from .forms import formCorreo
from reparación.models  import reparación

def enviar_correo(request):
    if request.method == 'POST':
        form = formCorreo(request.POST)
        if form.is_valid():
            destinatario = form.cleaned_data['destinatario']
            asunto = form.cleaned_data['asunto']
            mensaje = form.cleaned_data['mensaje']
            email_from = settings.DEFAULT_FROM_EMAIL

            send_mail(asunto, mensaje, email_from, [destinatario])
            return redirect('listado_producto_correo')
    else:
        form = formCorreo()

    return render(request, 'técnico/enviar_correo.html', {'form': form})

def success(request):
    return render(request, 'técnico/success.html')


def listadoProductosCorreo(request):
    preguntas = reparación.objects.all()
    data = {'preguntas' : preguntas}
    return render(request, 'técnico/listadoReparación.html', data)