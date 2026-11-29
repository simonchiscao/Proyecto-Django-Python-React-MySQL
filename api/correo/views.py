import json
from django.conf import settings
from django.core.mail import send_mail
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from reparación.models import reparación
from .forms import formCorreo


def _serializar_reparacion(item):
    return {
        "id": item.id,
        # Ajusta estos campos según tu modelo `reparación`:
        # "usuario": getattr(item, "usuario", None),
        # "email_usuario": getattr(item, "email_usuario", None),
        # "descripcion": getattr(item, "descripcion", None),
        "texto": str(item),
    }


@require_http_methods(["GET"])
def api_listado_reparaciones_correo(request):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "No autenticado"}, status=401)

    qs = reparación.objects.all()
    return JsonResponse({"reparaciones": [_serializar_reparacion(r) for r in qs]})


@require_http_methods(["POST"])
def api_enviar_correo(request):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "No autenticado"}, status=401)

    if request.content_type and request.content_type.startswith("application/json"):
        try:
            datos = json.loads(request.body.decode("utf-8"))
        except json.JSONDecodeError:
            return JsonResponse({"error": "JSON inválido"}, status=400)
        form = formCorreo(datos)
    else:
        form = formCorreo(request.POST)

    if not form.is_valid():
        return JsonResponse({"errores": form.errors}, status=400)

    destinatario = form.cleaned_data["destinatario"]
    asunto = form.cleaned_data["asunto"]
    mensaje = form.cleaned_data["mensaje"]
    email_from = getattr(settings, "DEFAULT_FROM_EMAIL", None) or settings.EMAIL_HOST_USER

    try:
        enviados = send_mail(asunto, mensaje, email_from, [destinatario])
    except Exception as e:
        return JsonResponse(
            {"error": f"No se pudo enviar el correo: {str(e)}"},
            status=500,
        )

    return JsonResponse(
        {
            "mensaje": "Correo enviado correctamente",
            "enviados": enviados,
            "destinatario": destinatario,
        },
        status=200,
    )