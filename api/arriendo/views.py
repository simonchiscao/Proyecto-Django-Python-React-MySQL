import json
from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from django.views.decorators.http import require_http_methods
from .forms import FormsArriendo
from .models import arriendo


def _serializar_arriendo(item):
    return {
        "id": item.id,
        # Ajusta estos campos según tu modelo `arriendo`:
        # "bicicleta": str(item.bicicleta) if hasattr(item, "bicicleta") else None,
        # "fecha_inicio": str(item.fecha_inicio) if hasattr(item, "fecha_inicio") else None,
        # "fecha_fin": str(item.fecha_fin) if hasattr(item, "fecha_fin") else None,
        "usuario": item.usuario.username if item.usuario else None,
    }


def _parsear_payload(request):
    if request.content_type and request.content_type.startswith("application/json"):
        return json.loads(request.body.decode("utf-8"))
    return request.POST


@require_http_methods(["GET"])
def api_listar_arriendos(request):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "No autenticado"}, status=401)

    qs = arriendo.objects.filter(usuario=request.user)
    return JsonResponse({"arriendos": [_serializar_arriendo(a) for a in qs]})


@require_http_methods(["POST"])
def api_agregar_arriendo(request):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "No autenticado"}, status=401)

    try:
        datos = _parsear_payload(request)
    except json.JSONDecodeError:
        return JsonResponse({"error": "JSON inválido"}, status=400)

    form = FormsArriendo(datos, files=request.FILES)
    if form.is_valid():
        nuevo = form.save(commit=False)
        nuevo.usuario = request.user
        nuevo.save()
        return JsonResponse(
            {
                "mensaje": "Ingresado exitosamente",
                "arriendo": _serializar_arriendo(nuevo),
            },
            status=201,
        )

    return JsonResponse({"errores": form.errors}, status=400)


@require_http_methods(["POST", "PUT", "PATCH"])
def api_actualizar_arriendo(request, id):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "No autenticado"}, status=401)

    instancia = get_object_or_404(arriendo, id=id, usuario=request.user)

    try:
        datos = _parsear_payload(request)
    except json.JSONDecodeError:
        return JsonResponse({"error": "JSON inválido"}, status=400)

    form = FormsArriendo(datos, files=request.FILES, instance=instancia)
    if form.is_valid():
        actualizado = form.save()
        return JsonResponse(
            {
                "mensaje": "Actualizado",
                "arriendo": _serializar_arriendo(actualizado),
            }
        )

    return JsonResponse({"errores": form.errors}, status=400)


@require_http_methods(["DELETE", "POST"])
def api_eliminar_arriendo(request, id):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "No autenticado"}, status=401)

    instancia = get_object_or_404(arriendo, id=id, usuario=request.user)
    instancia.delete()
    return JsonResponse({"mensaje": "Eliminado", "id": id})

