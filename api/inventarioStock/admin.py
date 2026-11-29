from django.contrib import admin
from .models import productoReparación

class ProyectoAdmin(admin.ModelAdmin):
    list_display = ['nombreProductoReparación','descripciónProductoReparación','precioProductoReparación','cantidadEnStock','fechaCreación']
admin.site.register(productoReparación, ProyectoAdmin)
