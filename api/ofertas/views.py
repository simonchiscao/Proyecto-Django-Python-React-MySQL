import json
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from .forms import FormsOfertas
from .models import ofertas


def _serializar_oferta(item):
    return {
        "id": item.id,
        "texto": str(item),
        # Ajusta estos campos según tu modelo `ofertas`:
        # "titulo": getattr(item, "titulo", None),
        # "descuento": getattr(item, "descuento", None),
        # "imagen": item.imagen.url if getattr(item, "imagen", None) else None,
    }


@require_http_methods(["GET"])
def api_listar_ofertas(request):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "No autenticado"}, status=401)

    qs = ofertas.objects.all()
    return JsonResponse({"ofertas": [_serializar_oferta(o) for o in qs]})


@require_http_methods(["POST"])
def api_agregar_oferta(request):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "No autenticado"}, status=401)

    if request.content_type and request.content_type.startswith("application/json"):
        try:
            datos = json.loads(request.body.decode("utf-8"))
        except json.JSONDecodeError:
            return JsonResponse({"error": "JSON inválido"}, status=400)
        form = FormsOfertas(datos)
    else:
        form = FormsOfertas(request.POST, files=request.FILES)

    if form.is_valid():
        nueva = form.save()
        return JsonResponse(
            {
                "mensaje": "OFERTAS INGRESADO EXITOSAMENTE",
                "oferta": _serializar_oferta(nueva),
            },
            status=201,
        )

    return JsonResponse({"errores": form.errors}, status=400)