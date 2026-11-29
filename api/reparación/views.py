import json
from django.db.models import Q
from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from django.views.decorators.http import require_http_methods
from .forms import FormsReparación
from .models import reparación


def _serializar_reparacion(item):
    return {
        "id": item.id,
        "dia_reparación": getattr(item, "dia_reparación", None),
        "hora_reparación": getattr(item, "hora_reparación", None),
        "problema_reparación": getattr(item, "problema_reparación", None),
        "usuario": item.usuario.username if getattr(item, "usuario", None) else None,
    }


def _parsear_payload(request):
    if request.content_type and request.content_type.startswith("application/json"):
        return json.loads(request.body.decode("utf-8"))
    return request.POST


@require_http_methods(["GET"])
def api_listar_reparaciones(request):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "No autenticado"}, status=401)

    busqueda = request.GET.get("buscar", "").strip()
    qs = reparación.objects.filter(usuario=request.user)

    if busqueda:
        qs = qs.filter(
            Q(dia_reparación__icontains=busqueda)
            | Q(hora_reparación__icontains=busqueda)
            | Q(problema_reparación__icontains=busqueda)
        ).distinct()

    return JsonResponse({"reparaciones": [_serializar_reparacion(r) for r in qs]})


@require_http_methods(["POST"])
def api_agregar_reparacion(request):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "No autenticado"}, status=401)

    try:
        datos = _parsear_payload(request)
    except json.JSONDecodeError:
        return JsonResponse({"error": "JSON inválido"}, status=400)

    form = FormsReparación(datos)
    if form.is_valid():
        nueva = form.save(commit=False)
        nueva.usuario = request.user
        nueva.save()
        return JsonResponse(
            {
                "mensaje": "Ingresado exitosamente",
                "reparacion": _serializar_reparacion(nueva),
            },
            status=201,
        )

    return JsonResponse({"errores": form.errors}, status=400)


@require_http_methods(["POST", "PUT", "PATCH"])
def api_actualizar_reparacion(request, id):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "No autenticado"}, status=401)

    instancia = get_object_or_404(reparación, id=id, usuario=request.user)

    try:
        datos = _parsear_payload(request)
    except json.JSONDecodeError:
        return JsonResponse({"error": "JSON inválido"}, status=400)

    form = FormsReparación(datos, instance=instancia)
    if form.is_valid():
        actualizada = form.save()
        return JsonResponse(
            {
                "mensaje": "Actualizado",
                "reparacion": _serializar_reparacion(actualizada),
            }
        )

    return JsonResponse({"errores": form.errors}, status=400)


@require_http_methods(["DELETE", "POST"])
def api_eliminar_reparacion(request, id):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "No autenticado"}, status=401)

    instancia = get_object_or_404(reparación, id=id, usuario=request.user)
    instancia.delete()
    return JsonResponse({"mensaje": "Eliminado", "id": id})


@require_http_methods(["POST"])
def api_contacto_reparacion(request):
    try:
        datos = _parsear_payload(request)
    except json.JSONDecodeError:
        return JsonResponse({"error": "JSON inválido"}, status=400)

    name = (datos.get("name") or "").strip()
    email = (datos.get("email") or "").strip()
    subject = (datos.get("subject") or "").strip()
    message = (datos.get("message") or "").strip()

    if not all([name, email, subject, message]):
        return JsonResponse(
            {"error": "Todos los campos son obligatorios"},
            status=400,
        )

    print(name, email, subject, message)
    return JsonResponse({"mensaje": "Mensaje de contacto recibido"})