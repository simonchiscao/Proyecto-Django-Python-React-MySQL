import json
from django.db.models import Q
from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from django.views.decorators.http import require_http_methods
from .forms import ProductoReparacionForm
from .models import productoReparación


def _serializar_stock(item):
    return {
        "id": item.id,
        "nombreProductoReparación": getattr(item, "nombreProductoReparación", None),
        # Agrega aquí otros campos del modelo `productoReparación` si los tienes:
        # "cantidad": getattr(item, "cantidad", None),
        # "precio": getattr(item, "precio", None),
    }


def _parsear_payload(request):
    if request.content_type and request.content_type.startswith("application/json"):
        return json.loads(request.body.decode("utf-8"))
    return request.POST


@require_http_methods(["GET"])
def api_listar_inventario(request):
    busqueda = request.GET.get("buscar", "").strip()
    qs = productoReparación.objects.all()

    if busqueda:
        qs = qs.filter(
            Q(nombreProductoReparación__icontains=busqueda)
        ).distinct()

    return JsonResponse({"inventario": [_serializar_stock(i) for i in qs]})


@require_http_methods(["POST"])
def api_crear_inventario(request):
    try:
        datos = _parsear_payload(request)
    except json.JSONDecodeError:
        return JsonResponse({"error": "JSON inválido"}, status=400)

    form = ProductoReparacionForm(datos)
    if form.is_valid():
        nuevo = form.save()
        return JsonResponse(
            {
                "mensaje": "Ingresado exitosamente",
                "item": _serializar_stock(nuevo),
            },
            status=201,
        )

    return JsonResponse({"errores": form.errors}, status=400)


@require_http_methods(["POST", "PUT", "PATCH"])
def api_actualizar_inventario(request, id):
    instancia = get_object_or_404(productoReparación, id=id)

    try:
        datos = _parsear_payload(request)
    except json.JSONDecodeError:
        return JsonResponse({"error": "JSON inválido"}, status=400)

    form = ProductoReparacionForm(datos, instance=instancia)
    if form.is_valid():
        actualizado = form.save()
        return JsonResponse(
            {
                "mensaje": "Actualizado",
                "item": _serializar_stock(actualizado),
            }
        )

    return JsonResponse({"errores": form.errors}, status=400)


@require_http_methods(["DELETE", "POST"])
def api_eliminar_inventario(request, id):
    instancia = get_object_or_404(productoReparación, id=id)
    instancia.delete()
    return JsonResponse({"mensaje": "Eliminado", "id": id})