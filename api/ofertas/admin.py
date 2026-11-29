from django.contrib import admin
from .models import ofertas

class ProyectoAdmin(admin.ModelAdmin):
    list_display = ['descuento','descripciónOfertas','imagenOfertas']
admin.site.register(ofertas, ProyectoAdmin)