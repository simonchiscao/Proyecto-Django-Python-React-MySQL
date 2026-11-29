from django.urls import path
from .views import (
    api_obtener_carrito,
    api_agregar_producto_carrito,
    api_eliminar_producto_carrito,
    api_restar_producto_carrito,
    api_sumar_producto_carrito,
    api_limpiar_carrito,
    api_guardar_carrito,
    api_seguimiento_carrito,
    api_actualizar_seguimiento,
)

app_name = "carro"

urlpatterns = [
    path("", api_obtener_carrito, name="api_obtener_carrito"),
    path("agregar/<int:producto_id>/", api_agregar_producto_carrito, name="api_agregar_producto_carrito"),
    path("eliminar/<int:producto_id>/", api_eliminar_producto_carrito, name="api_eliminar_producto_carrito"),
    path("restar/<int:producto_id>/", api_restar_producto_carrito, name="api_restar_producto_carrito"),
    path("sumar/<int:producto_id>/", api_sumar_producto_carrito, name="api_sumar_producto_carrito"),
    path("limpiar/", api_limpiar_carrito, name="api_limpiar_carrito"),
    path("guardar/", api_guardar_carrito, name="api_guardar_carrito"),
    path("seguimiento/", api_seguimiento_carrito, name="api_seguimiento_carrito"),
    path("seguimiento/<int:id>/actualizar/", api_actualizar_seguimiento, name="api_actualizar_seguimiento"),
]