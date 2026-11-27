from django.urls import path
from .views import eliminar_producto, agregar_producto, restar_producto,limpiar_carrito, guardar_carrito_en_db, sumar_producto



app_name="carro"

urlpatterns = [

    path('agregar/<int:producto_id>/',agregar_producto, name="agregar"),
    path("eliminar/<int:producto_id>/",eliminar_producto, name="eliminar"),
    path("restar/<int:producto_id>/",restar_producto, name="restar"),
    path("sumar/<int:producto_id>/",sumar_producto, name="sumar"),
    path("limpiar/",limpiar_carrito, name="limpiar"),
    path("", guardar_carrito_en_db, name="guardar")
    
]