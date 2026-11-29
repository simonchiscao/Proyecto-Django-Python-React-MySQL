import json
from django.contrib.auth import authenticate, login, logout
from django.http import JsonResponse
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_http_methods
from .forms import UserRegisterForm


def _parsear_payload(request):
    if request.content_type and request.content_type.startswith("application/json"):
        return json.loads(request.body.decode("utf-8"))
    return request.POST


def _usuario_json(user):
    return {
        "id": user.id,
        "username": user.username,
        "email": user.email,
        "is_staff": user.is_staff,
    }


@require_http_methods(["GET"])
@ensure_csrf_cookie
def api_csrf(request):
    return JsonResponse({"detail": "CSRF cookie configurada"})


@require_http_methods(["GET"])
def api_sesion_actual(request):
    if not request.user.is_authenticated:
        return JsonResponse({"authenticated": False, "user": None})
    return JsonResponse({"authenticated": True, "user": _usuario_json(request.user)})


@require_http_methods(["POST"])
def api_login(request):
    try:
        datos = _parsear_payload(request)
    except json.JSONDecodeError:
        return JsonResponse({"error": "JSON inválido"}, status=400)

    username = datos.get("username") or datos.get("usernamee")
    password = datos.get("password")

    if not username or not password:
        return JsonResponse(
            {"error": "Debes indicar usuario y contraseña"},
            status=400,
        )

    user = authenticate(request, username=username, password=password)
    if user is None:
        return JsonResponse(
            {"error": "Usuario o contraseña incorrectos"},
            status=401,
        )

    login(request, user)
    return JsonResponse(
        {
            "mensaje": "Ingresado exitosamente",
            "user": _usuario_json(user),
        }
    )


@require_http_methods(["POST"])
def api_register(request):
    try:
        datos = _parsear_payload(request)
    except json.JSONDecodeError:
        return JsonResponse({"error": "JSON inválido"}, status=400)

    form = UserRegisterForm(datos)
    if not form.is_valid():
        return JsonResponse({"errores": form.errors}, status=400)

    user = form.save()
    login(request, user)
    return JsonResponse(
        {
            "mensaje": f"Usuario {user.username} creado con éxito.",
            "user": _usuario_json(user),
        },
        status=201,
    )


@require_http_methods(["POST"])
def api_logout(request):
    logout(request)
    return JsonResponse({"mensaje": "Sesión cerrada"})