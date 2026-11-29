import json
from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from django.views.decorators.http import require_http_methods
from carritoCompra.forms import PostForm
from carritoCompra.models import ItemCarrito
from productos.models import producto
from .Carrito import Carrito


def _serializar_item_carrito(item):
    return {
        "id": item.id,
        "nombre": getattr(item, "nombre", None),
        "cantidad": getattr(item, "cantidad", None),
        # Agrega aquí otros campos de ItemCarrito si los necesitas:
        # "estadoSeguimiento": getattr(item, "estadoSeguimiento", None),
        # "fechaEstadoSeguimiento": str(getattr(item, "fechaEstadoSeguimiento", "")) or None,
    }


def _estado_carrito_json(request, extra=None):
    carrito = Carrito(request)
    payload = {
        "carrito": carrito.carrito,
    }
    if extra:
        payload.update(extra)
    return JsonResponse(payload)


@require_http_methods(["GET"])
def api_obtener_carrito(request):
    return _estado_carrito_json(request)


@require_http_methods(["POST"])
def api_agregar_producto_carrito(request, producto_id):
    prod = get_object_or_404(producto, id=producto_id)
    carrito = Carrito(request)
    carrito.agregar(prod)
    return _estado_carrito_json(request, {"mensaje": "Producto agregado al carrito"})


@require_http_methods(["POST", "DELETE"])
def api_eliminar_producto_carrito(request, producto_id):
    prod = get_object_or_404(producto, id=producto_id)
    carrito = Carrito(request)
    carrito.eliminar(prod)
    return _estado_carrito_json(request, {"mensaje": "Producto eliminado del carrito"})


@require_http_methods(["POST"])
def api_restar_producto_carrito(request, producto_id):
    prod = get_object_or_404(producto, id=producto_id)
    carrito = Carrito(request)
    carrito.restar(prod)
    return _estado_carrito_json(request, {"mensaje": "Cantidad disminuida"})


@require_http_methods(["POST"])
def api_sumar_producto_carrito(request, producto_id):
    prod = get_object_or_404(producto, id=producto_id)
    carrito = Carrito(request)
    carrito.sumar(prod)
    return _estado_carrito_json(request, {"mensaje": "Cantidad aumentada"})


@require_http_methods(["POST"])
def api_limpiar_carrito(request):
    carrito = Carrito(request)
    carrito.limpiar()
    return _estado_carrito_json(request, {"mensaje": "Carrito vaciado"})


@require_http_methods(["POST"])
def api_guardar_carrito(request):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "No autenticado"}, status=401)

    carrito = Carrito(request)
    try:
        carrito_obj = carrito.guardar_en_db()
        carrito_obj.usuario = request.user
        carrito_obj.save()
        return JsonResponse(
            {
                "mensaje": "Su proceso de pago se procesará en cuanto nos comuniquemos con usted, gracias por preferirnos.",
                "id": carrito_obj.id,
            },
            status=201,
        )
    except Exception as e:
        return JsonResponse(
            {"error": f"Hubo un error al guardar el carrito: {str(e)}"},
            status=400,
        )


@require_http_methods(["GET"])
def api_seguimiento_carrito(request):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "No autenticado"}, status=401)

    items = ItemCarrito.objects.filter(usuario=request.user)
    return JsonResponse({"items": [_serializar_item_carrito(i) for i in items]})


@require_http_methods(["POST", "PUT", "PATCH"])
def api_actualizar_seguimiento(request, id):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "No autenticado"}, status=401)

    instancia = get_object_or_404(ItemCarrito, id=id, usuario=request.user)

    if request.content_type and request.content_type.startswith("application/json"):
        try:
            datos = json.loads(request.body.decode("utf-8"))
        except json.JSONDecodeError:
            return JsonResponse({"error": "JSON inválido"}, status=400)
        form = PostForm(datos, instance=instancia)
    else:
        form = PostForm(request.POST, instance=instancia)

    if form.is_valid():
        actualizado = form.save()
        return JsonResponse(
            {
                "mensaje": "Actualizado",
                "item": _serializar_item_carrito(actualizado),
            }
        )

    return JsonResponse({"errores": form.errors}, status=400)