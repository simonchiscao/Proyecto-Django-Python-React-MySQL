import json
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from .forms import FormsPromocion
from .models import promociones


def _serializar_promocion(item):
    return {
        "id": item.id,
        "texto": str(item),
        # Ajusta estos campos según tu modelo `promociones`:
        # "titulo": getattr(item, "titulo", None),
        # "descripcion": getattr(item, "descripcion", None),
        # "imagen": item.imagen.url if getattr(item, "imagen", None) else None,
    }


@require_http_methods(["GET"])
def api_listar_promociones(request):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "No autenticado"}, status=401)

    qs = promociones.objects.all()
    return JsonResponse({"promociones": [_serializar_promocion(p) for p in qs]})


@require_http_methods(["POST"])
def api_agregar_promocion(request):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "No autenticado"}, status=401)

    if request.content_type and request.content_type.startswith("application/json"):
        try:
            datos = json.loads(request.body.decode("utf-8"))
        except json.JSONDecodeError:
            return JsonResponse({"error": "JSON inválido"}, status=400)
        form = FormsPromocion(datos)
    else:
        form = FormsPromocion(request.POST, files=request.FILES)

    if form.is_valid():
        nueva = form.save()
        return JsonResponse(
            {
                "mensaje": "PROMOCIÓN INGRESADO EXITOSAMENTE",
                "promocion": _serializar_promocion(nueva),
            },
            status=201,
        )

    return JsonResponse({"errores": form.errors}, status=400)