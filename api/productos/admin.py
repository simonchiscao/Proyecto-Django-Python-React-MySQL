from django.contrib import admin
from .models import producto

class ProyectoAdmin(admin.ModelAdmin):
    list_display = ['nombreProducto','descripciónProducto','imagenProducto','precioProducto']
admin.site.register(producto, ProyectoAdmin)