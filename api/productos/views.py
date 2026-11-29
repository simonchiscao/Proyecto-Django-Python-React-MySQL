import json
from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from django.db.models import Q
from django.views.decorators.http import require_http_methods
from .forms import FormsProducto
from .models import producto


@require_http_methods(["GET"])
def api_listar_productos(request):
    busqueda = request.GET.get("buscar", "").strip()
    qs = producto.objects.all()

    if busqueda:
        qs = qs.filter(Q(nombreProducto__icontains=busqueda)).distinct()

    items = [
        {
            "id": p.id,
            "nombreProducto": p.nombreProducto,
            "precioProducto": p.precioProducto,
            # Agrega aquí otros campos del modelo si los necesitas
            # "imagenProducto": p.imagenProducto.url if p.imagenProducto else None,
        }
        for p in qs
    ]
    return JsonResponse({"productos": items})


@require_http_methods(["POST"])
def api_agregar_producto(request):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "No autenticado"}, status=401)

    # Soporta tanto FormData (con archivos) como JSON
    if request.content_type and request.content_type.startswith("application/json"):
        try:
            payload = json.loads(request.body.decode("utf-8"))
        except json.JSONDecodeError:
            return JsonResponse({"error": "JSON inválido"}, status=400)
        form = FormsProducto(payload)
    else:
        form = FormsProducto(request.POST, files=request.FILES)

    if form.is_valid():
        nuevo = form.save()
        return JsonResponse(
            {
                "mensaje": "PRODUCTO INGRESADO EXITOSAMENTE",
                "producto": {
                    "id": nuevo.id,
                    "nombreProducto": nuevo.nombreProducto,
                    "precioProducto": nuevo.precioProducto,
                },
            },
            status=201,
        )

    return JsonResponse({"errores": form.errors}, status=400)


@require_http_methods(["POST", "PUT", "PATCH"])
def api_actualizar_producto(request, id):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "No autenticado"}, status=401)

    instancia = get_object_or_404(producto, id=id)

    if request.content_type and request.content_type.startswith("application/json"):
        try:
            payload = json.loads(request.body.decode("utf-8"))
        except json.JSONDecodeError:
            return JsonResponse({"error": "JSON inválido"}, status=400)
        form = FormsProducto(payload, instance=instancia)
    else:
        form = FormsProducto(request.POST, files=request.FILES, instance=instancia)

    if form.is_valid():
        actualizado = form.save()
        return JsonResponse(
            {
                "mensaje": "Actualizado",
                "producto": {
                    "id": actualizado.id,
                    "nombreProducto": actualizado.nombreProducto,
                    "precioProducto": actualizado.precioProducto,
                },
            }
        )

    return JsonResponse({"errores": form.errors}, status=400)